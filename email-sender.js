const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'blabla@gmail.com',
    pass: 'vevl ledv rmex gyuy' // ← paste here
  }
});

const mailOptions = {
  from: 'blabla@gmail.com',
  to: 'blabla@gmail.com',
  subject: 'Hello from Node.js',
  text: 'Email sent successfully using Nodemailer!'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});
