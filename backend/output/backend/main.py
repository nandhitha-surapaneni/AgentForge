from fastapi import FastAPI

app = FastAPI()

# Define routes
@app.get("/")
def read_root():
    return {"message": "Welcome to the FastAPI backend"}

# Define services
# No services defined in the input, so nothing to add here