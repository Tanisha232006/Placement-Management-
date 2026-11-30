export const Payment = (amt, onPaymentSuccess) => {
  
    

    var options = {
      // "key": "rzp_test_TT4eLAyspCv70I",
      "key": "rzp_test_TTOLjV3F3rYieE",
      // Ouyug8bQ5zCspbECTN2pxh2c
      "amount": amt * 100,
      "currency": "INR",
      "name": "GT Template Store ", 
      "description": "Test Transaction",
      "image": "Resume-Builder.png",
      // "order_id": "order_9A33XWu170gUtm",
      "handler": function (response) {
        
        console.log(response);
        alert("Payment Successful! ");

        //we can use the below code to navigate to the preview page after payment success
        if(onPaymentSuccess) {
          onPaymentSuccess();
        }
        
      },
      "prefill": {
        "name": "Tanisha Tangri",
        "email": "tanishatangri23@example.com",
        "contact": "+919999999999"
      },
      "notes": {
        "address": "Moga, Punjab"
      },
      "theme": {
        "color": "#3399cc"
      }
    };
    var rzp1 = new window.Razorpay(options);
    rzp1.on('payment.failed', function (response) {
            console.log(response);
            alert("Payment Failed! Please try again.");

      // alert(response.error.code);
      // alert(response.error.description);
      // alert(response.error.source);
      // alert(response.error.step);
      // alert(response.error.reason);
      // alert(response.error.metadata.order_id);
      // alert(response.error.metadata.payment_id);
    });
    // document.getElementById('rzp-button1').onclick = function(e){
    rzp1.open();
    // }

  };
