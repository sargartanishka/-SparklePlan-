from flask import Flask, render_template, jsonify, request
import sqlite3

app = Flask(__name__)

# Basic route to load your beautiful main page
@app.route('/')
def home():
    return render_template('index.html')

# Simple backend API structure ready for your data storage later
@app.route('/api/tasks', methods=['GET', 'POST'])
def handle_tasks():
    if request.method == 'POST':
        # Code to save tasks will go here
        return jsonify({"message": "Task saved!"})
    return jsonify([])

if __name__ == '__main__':
    # Starts the server locally
    app.run(debug=True)