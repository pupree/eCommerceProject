const emailTemplate = (otp, link, username) =>{
    return`
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
      background-color: #f9f9f9;
    }
    .container {
      max-width: 600px;
      margin: 20px auto;
      background: #ffffff;
      padding: 20px;
      border: 1px solid #dddddd;
      border-radius: 5px;
    }
    .header {
      font-size: 18px;
      margin-bottom: 20px;
    }
    .divider {
      border-top: 1px solid #dddddd;
      margin: 20px 0;
    }
    .otp {
      font-size: 24px;
      font-weight: bold;
      color: #007BFF;
    }
    .cta-button {
      display: inline-block;
      background-color: #007BFF;
      color: #ffffff;
      text-decoration: none;
      padding: 10px 20px;
      border-radius: 5px;
      margin: 20px 0;
      text-align: center;
    }
    .footer img {
      max-width: 100%;
      height: auto;
      border-radius: 5px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
        <h2>Hello ${username}</h2>
        <p>Here is your verification code</p>
    </div>
    
    <div class="divider"></div>
    <p>Verification code is <strong>${otp}</strong> </p>
    <p><span class="otp">8713</span>. Your OTP expires within 10 minutes.</p>
    <a href="${link}" class="cta-button">Click Me</a>
    <div class="footer">
      <img src="https://via.placeholder.com/600x200" alt="Promotional Image">
    </div>
  </div>
</body>
</html>
`
}

module.exports = {emailTemplate}

