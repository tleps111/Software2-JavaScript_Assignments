from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/prime_number/<int:number>', methods=['GET'])
def prime_number(number):
    found_divisor = False

    if number < 2:
        found_divisor = True
    else:
        for divisor in range(2, number):
            if number % divisor == 0:
                found_divisor = True
                break

    return jsonify({
    "Number": number,
    "isPrime": not found_divisor
})

if __name__ == '__main__':
    app.run(port=3000, debug=True)

