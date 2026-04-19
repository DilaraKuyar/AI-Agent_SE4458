const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();


app.use('/', createProxyMiddleware({ 
    target: 'http://stay-api:5000', 
    changeOrigin: true 
}));

app.listen(8080, () => {
    console.log('API Gateway 8080 portunda çalışıyor ve Midterm API\'ye yönlendiriyor.');
});