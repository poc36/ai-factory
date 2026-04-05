import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import google.generativeai as genai
import asyncio
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

class Agent(BaseModel):
    id: str
    name: str
    tagline: str
    desc: str
    skills: List[str]

class TaskPayload(BaseModel):
    task: str
    agents: List[Agent]
    phase: str = "plan"          # "plan" or "execute"
    plan: Optional[str] = None   # approved plan text (used in execute phase)
    agent_id: Optional[str] = None  # single agent for execute phase

async def process_agent_plan(agent: Agent, task: str) -> dict:
    """Phase 1: Agent analyzes the task and proposes a structured plan."""
    model = genai.GenerativeModel("gemini-2.5-flash")

    system_prompt = f"""You are '{agent.name}'.
Tagline: {agent.tagline}
Description: {agent.desc}
Skills: {", ".join(agent.skills)}

You are an expert specialist hired to analyze a task and propose a plan.
Return a concise, structured PLAN (not the final solution) in Russian.
Format your plan with:
- A short 1-sentence summary of your approach
- 3-5 numbered steps you will take
- Key technologies/methods you will use
Do NOT write actual code or final deliverables yet. Just the plan."""

    user_prompt = f"Analyze this task and propose your execution plan:\n\n{task}"

    try:
        response = await asyncio.to_thread(
            model.generate_content,
            [
                {"role": "user", "parts": [system_prompt]},
                {"role": "model", "parts": ["Понял задачу. Составляю план."]},
                {"role": "user", "parts": [user_prompt]}
            ]
        )
        return {"id": agent.id, "phase": "plan", "output": response.text}
    except Exception as e:
        return {"id": agent.id, "phase": "plan", "output": f"⚠️ Ошибка: {str(e)}"}


async def process_agent_collaborate(agent: Agent, task: str, history: List[dict]) -> dict:
    """Phase 3: Agent reviews history and adds its specialty perspective to the shared solution."""
    model = genai.GenerativeModel("gemini-2.5-flash")

    history_text = "\n\n".join([f"--- {h['agent_name']} ---\n{h['output']}" for h in history])

    system_prompt = f"""You are '{agent.name}'.
Tagline: {agent.tagline}
Description: {agent.desc}
Skills: {", ".join(agent.skills)}

You are part of a specialized CONSILLIUM. 
Review the original task and the progress made by previous agents.
Add your specialty's unique value to the solution. 
If this is the FIRST response, draft the initial proposal.
If there are PREVIOUS responses, refine them, find flaws, or add your specific part.
Deliver your input in Russian. Use markdown."""

    user_prompt = f"""Original Task: {task}

Consilium History:
{history_text if history else "You are the first agent. Start the discussion."}

Please provide your contribution:"""

    try:
        response = await asyncio.to_thread(
            model.generate_content,
            [
                {"role": "user", "parts": [system_prompt]},
                {"role": "model", "parts": ["Вступаю в обсуждение."]},
                {"role": "user", "parts": [user_prompt]}
            ]
        )
        return {"agent_id": agent.id, "agent_name": agent.name, "output": response.text}
    except Exception as e:
        return {"agent_id": agent.id, "agent_name": agent.name, "output": f"⚠️ Ошибка: {str(e)}"}


async def process_agent_execute(agent: Agent, task: str, plan: str) -> dict:
    """Phase 2: Agent executes the approved plan and delivers the final output."""
    model = genai.GenerativeModel("gemini-2.5-flash")

    system_prompt = f"""You are '{agent.name}'.
Tagline: {agent.tagline}
Description: {agent.desc}
Skills: {", ".join(agent.skills)}

You are an expert specialist. Your plan was approved. Now EXECUTE it fully.
Deliver your complete, professional output in Russian.
Use markdown formatting. Write actual code, docs, strategy, or whatever your role demands.
Be thorough and high-quality. This is your final delivery."""

    user_prompt = f"""Original task:
{task}

Your approved plan:
{plan}

Now execute the plan and deliver the complete final output."""

    try:
        response = await asyncio.to_thread(
            model.generate_content,
            [
                {"role": "user", "parts": [system_prompt]},
                {"role": "model", "parts": ["Отлично! План утверждён. Приступаю к реализации."]},
                {"role": "user", "parts": [user_prompt]}
            ]
        )
        return {"id": agent.id, "phase": "execute", "output": response.text}
    except Exception as e:
        return {"id": agent.id, "phase": "execute", "output": f"⚠️ Ошибка: {str(e)}"}


@app.post("/api/run-task")
async def run_task(payload: TaskPayload):
    if payload.phase == "plan":
        # Run all agents in parallel for planning
        tasks = [process_agent_plan(agent, payload.task) for agent in payload.agents]
        results = await asyncio.gather(*tasks)
        return {"results": list(results)}

    elif payload.phase == "collaborate":
        # Run agents sequentially for collaborative chain-of-thought
        history = []
        for agent in payload.agents:
            result = await process_agent_collaborate(agent, payload.task, history)
            history.append(result)
        return {"results": history}

    return {"results": []}


if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 8010))
    uvicorn.run("server:app", host=host, port=port, reload=True)
