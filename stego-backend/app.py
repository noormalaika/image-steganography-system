#!/usr/bin/env python
# coding: utf-8

# In[ ]:


from flask import Flask, request, send_file, jsonify
from flask_cors import CORS
import numpy as np
from PIL import Image
import io

app = Flask(__name__)
CORS(app) # Allows React to talk to Python

@app.route('/hide', methods=['POST'])
def hide():
    cover = Image.open(request.files['cover']).convert('RGB')
    secret = Image.open(request.files['secret']).convert('RGB').resize(cover.size)
    
    # The 4-bit LSB Logic
    stego_arr = (np.array(cover) & 0xF0) | (np.array(secret) >> 4)
    
    img_io = io.BytesIO()
    Image.fromarray(stego_arr).save(img_io, 'PNG')
    img_io.seek(0)
    return send_file(img_io, mimetype='image/png')

@app.route('/extract', methods=['POST'])
def extract():
    stego = Image.open(request.files['stego']).convert('RGB')
    # Extract Logic
    extracted_arr = (np.array(stego) << 4) & 0xF0
    
    img_io = io.BytesIO()
    Image.fromarray(extracted_arr).save(img_io, 'PNG')
    img_io.seek(0)
    return send_file(img_io, mimetype='image/png')

if __name__ == '__main__':
    app.run(debug=True, port=5000)

