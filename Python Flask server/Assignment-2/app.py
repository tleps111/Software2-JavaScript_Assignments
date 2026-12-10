import json
from flask import Flask, jsonify

app = Flask(__name__)

with open('dictionary.json', 'r', encoding='utf-8') as file:
    dictionary = json.load(file)

@app.route('/translate/<word>', methods=['GET'])
def translate(word):
    word = word.lower()
    if word in dictionary:
        return jsonify({
            "English": word,
            "Finnish": dictionary[word]
        })
    else:
        return jsonify({"error": "Word not found"}), 404

@app.route('/words', methods=['GET'])
def get_words():
    return jsonify(list(dictionary.keys())) 

if __name__ == '__main__':
    app.run(port=3000, debug=True)