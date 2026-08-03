import os
import json
from flask import Flask, request, Response
from flask_cors import CORS
from supabase import create_client, Client

app = Flask(__name__)
CORS(app)

# Supabase client
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# GET all
@app.route("/Dishes", methods=["GET"])
def get_items():
    response = supabase.table("Dishes").select("*").execute()
    return Response(json.dumps(response.data), mimetype="application/json")

# GET one
@app.route("/Dishes/<id>", methods=["GET"])
def get_item(id):
    response = supabase.table("Dishes").select("*").eq("id", id).execute()
    return Response(json.dumps(response.data), mimetype="application/json")

# POST create
@app.route("/Dishes", methods=["POST"])
def create_item():
    body = request.json
    response = supabase.table("Dishes").insert(body).execute()
    return Response(json.dumps(response.data), mimetype="application/json")

# PUT update
@app.route("/Dishes/<id>", methods=["PUT"])
def update_item(id):
    body = request.json
    response = supabase.table("Dishes").update(body).eq("id", id).execute()
    return Response(json.dumps(response.data), mimetype="application/json")

# DELETE
@app.route("/Dishes/<id>", methods=["DELETE"])
def delete_item(id):
    response = supabase.table("Dishes").delete().eq("id", id).execute()
    return Response(json.dumps(response.data), mimetype="application/json")

# RUN
if __name__ == "__main__":
    app.run(debug=True)




