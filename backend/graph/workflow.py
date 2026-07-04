from agents.planner import planner_agent
from agents.ui_agent import ui_agent
from agents.backend_agent import backend_agent
from agents.db_agent import db_agent
from agents.codegen.frontend_code import frontend_code_agent
from agents.codegen.backend_code import backend_code_agent
from agents.codegen.schema_code import schema_code_agent
from utils.file_writer import save_file
from utils.code_cleaner import clean_code

def run_workflow(prompt):
    plan = planner_agent(prompt)
    ui = ui_agent(plan)
    backend = backend_agent(plan)
    db = db_agent(plan)

    frontend_code = clean_code(frontend_code_agent(ui))
    backend_code = clean_code(backend_code_agent(backend))
    schema_code = clean_code(schema_code_agent(db))
    
    save_file("output/frontend/App.tsx", frontend_code)
    save_file("output/backend/main.py", backend_code)
    save_file("output/schema.sql", schema_code)

    return {
        "planner_output": plan,
        "ui_output": ui,
        "backend_output": backend,
        "db_output": db,
        "files": {
            "App.tsx": frontend_code,
            "main.py": backend_code,
            "schema.sql": schema_code
        },
        "generated_files": {
            "frontend": "output/frontend/App.tsx",
            "backend": "output/backend/main.py",
            "schema": "output/schema.sql"
        }
    }