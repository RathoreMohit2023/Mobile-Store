require ('dotenv').config();

const express = require('express');
const app = express();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const bodyParser = require('body-parser');
const cors = require('cors');

app.use(cors());
app.use(bodyParser.json());

app.post('/create-payment-intent', async (req, res) => {
        try{
            const { amount, currency } = req.body;

            const paymentIntent = await stripe.paymentIntents.create({
               amount,
               currency,
               payment_method_types: ["card"],
            });


            console.log('Full payment Intent:', paymentIntent);
            
            res.send ({
                clientSecret: paymentIntent.client_secret,
                paymentIntentId: paymentIntent.id
            })
        }
        catch(error){
            console.error('Stripe Error:', error);
            res.status(500).send({error: error.message});
        }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
    console.log('Server running on http://localhost:3000');
});

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
  
// })


