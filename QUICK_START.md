# Research Paper Management System - Quick Setup Guide



### What You Get:
✅ Complete web application with authentication
✅ Add, edit, delete research papers
✅ Advanced filtering system
✅ Beautiful analytics dashboard with charts
✅ Fully responsive design
✅ Professional UI/UX

### Quick Start (5 minutes):

1. **Install Node.js** (if not installed)
   - Download from: https://nodejs.org
   - Install the LTS version

2. **Install MongoDB** (Choose one):
   
   **Option A - MongoDB Atlas (Cloud - Easiest)**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free account
   - Create a free cluster
   - Get connection string
   - Update in `.env` file

   **Option B - Local MongoDB**
   - Download from: https://www.mongodb.com/try/download/community
   - Install and start MongoDB service

3. **Setup Application**
   ```bash
   cd research-paper-app
   npm install
   npm start
   ```

4. **Open Browser**
   - Go to: http://localhost:5000
   - Sign up with your email
   - Start adding papers!

### All Features Working:
- ✅ Sign In / Sign Up
- ✅ Add Papers with all fields
- ✅ View Library with filters
- ✅ Edit/Delete papers
- ✅ Analytics with 3 types of charts
- ✅ Funnel chart for reading stages
- ✅ Scatter plot for citations
- ✅ Stacked bar chart for domains

### Deployment (Optional):
- **Vercel**: `vercel` (easiest)
- **Heroku**: `git push heroku main`
- **Netlify**: Deploy public folder
- **Railway**: Connect GitHub repo

---

## हिंदी निर्देश

### आपको क्या मिलेगा:
✅ प्रमाणीकरण के साथ पूर्ण वेब एप्लिकेशन
✅ रिसर्च पेपर जोड़ें, संपादित करें, हटाएं
✅ उन्नत फ़िल्टरिंग सिस्टम
✅ चार्ट के साथ सुंदर एनालिटिक्स डैशबोर्ड
✅ पूरी तरह से रिस्पॉन्सिव डिजाइन
✅ प्रोफेशनल UI/UX

### त्वरित शुरुआत (5 मिनट):

1. **Node.js इंस्टॉल करें** (अगर नहीं है)
   - डाउनलोड करें: https://nodejs.org
   - LTS वर्जन इंस्टॉल करें

2. **MongoDB इंस्टॉल करें** (कोई एक चुनें):
   
   **विकल्प A - MongoDB Atlas (क्लाउड - सबसे आसान)**
   - जाएं: https://www.mongodb.com/cloud/atlas
   - फ्री अकाउंट बनाएं
   - फ्री क्लस्टर बनाएं
   - कनेक्शन स्ट्रिंग लें
   - `.env` फाइल में अपडेट करें

   **विकल्प B - लोकल MongoDB**
   - डाउनलोड करें: https://www.mongodb.com/try/download/community
   - इंस्टॉल करें और MongoDB सर्विस स्टार्ट करें

3. **एप्लिकेशन सेटअप करें**
   ```bash
   cd research-paper-app
   npm install
   npm start
   ```

4. **ब्राउज़र खोलें**
   - जाएं: http://localhost:5000
   - अपने ईमेल से साइन अप करें
   - पेपर जोड़ना शुरू करें!

### सभी फीचर्स काम कर रहे हैं:
- ✅ साइन इन / साइन अप
- ✅ सभी फील्ड के साथ पेपर जोड़ें
- ✅ फ़िल्टर के साथ लाइब्रेरी देखें
- ✅ पेपर एडिट/डिलीट करें
- ✅ 3 प्रकार के चार्ट के साथ एनालिटिक्स
- ✅ रीडिंग स्टेज के लिए फनल चार्ट
- ✅ साइटेशन के लिए स्कैटर प्लॉट
- ✅ डोमेन के लिए स्टैक्ड बार चार्ट

### डिप्लॉयमेंट (वैकल्पिक):
- **Vercel**: `vercel` (सबसे आसान)
- **Heroku**: `git push heroku main`
- **Netlify**: पब्लिक फोल्डर डिप्लॉय करें
- **Railway**: GitHub रेपो कनेक्ट करें

---

## Project Structure / प्रोजेक्ट स्ट्रक्चर

```
research-paper-app/
├── server.js           # Backend API
├── package.json        # Dependencies
├── .env               # Configuration
├── README.md          # Full documentation
└── public/
    ├── index.html     # Main HTML
    ├── app.js         # Frontend logic
    └── styles.css     # Styling
```

## Technologies Used / प्रयुक्त तकनीकें

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: HTML5, CSS3, JavaScript
- **Charts**: Chart.js
- **Auth**: JWT, bcryptjs
- **Database**: MongoDB (Local or Atlas)

## Support / सहायता

अगर कोई समस्या हो तो:
1. README.md देखें
2. Console logs चेक करें  
3. MongoDB कनेक्शन वेरिफाई करें
4. सभी dependencies इंस्टॉल हैं, ये चेक करें

---

**Made with ❤️ | बनाया गया ❤️ के साथ**
