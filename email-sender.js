const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'marc.kompar@gmail.com',
    pass: 'vevl ledv rmex gyuy' // ← paste here
  }
});

const mailOptions = {
  from: 'marc.kompar@gmail.com',
  to: 'marc.kompar@gmail.com',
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
