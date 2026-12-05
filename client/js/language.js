(function () {
    "use strict";

    const translations = {
        "Home": "मुख्यपृष्ठ",
        "Explore Places": "ठिकाणे शोधा",
        "Map": "नकाशा",
        "Chatbot": "चॅटबॉट",
        "Reviews": "अभिप्राय",
        "About Us": "आमच्याबद्दल",
        "Login": "लॉग इन",
        "Register": "नोंदणी करा",
        "Profile": "प्रोफाइल",
        "Explore Pune, Maharashtra": "पुणे, महाराष्ट्र एक्सप्लोर करा",
        "EXPLORE PUNE, MAHARASHTRA": "पुणे, महाराष्ट्र एक्सप्लोर करा",
        "Discover Places": "ठिकाणे शोधा",
        "Beyond the Ordinary.": "सामान्यतेपलीकडील ठिकाणे.",
        "Discover Places Beyond the Ordinary.": "सामान्यतेपलीकडील ठिकाणे शोधा.",
        "Uncover hidden destinations, explore ancient forts, peaceful lakes, beautiful waterfalls and the untold stories of Pune.": "पुण्यातील लपलेली ठिकाणे, प्राचीन किल्ले, शांत तलाव, सुंदर धबधबे आणि त्यांच्या न सांगितलेल्या गोष्टी शोधा.",
        "Explore Destinations": "पर्यटनस्थळे शोधा",
        "Explore Map": "नकाशा पाहा",
        "Beautiful Destinations": "सुंदर पर्यटनस्थळे",
        "Rich History": "समृद्ध इतिहास",
        "New Experiences": "नवे अनुभव",
        "Scroll to Explore": "शोधण्यासाठी खाली स्क्रोल करा",
        "WELCOME TO HIDDENGEMS": "हिडनजेम्समध्ये आपले स्वागत आहे",
        "Every Place Has a Story": "प्रत्येक ठिकाणाची एक गोष्ट असते",
        "Discover the beauty of Pune through places that deserve to be explored. From historical monuments to peaceful natural destinations, find your next memorable experience.": "पुण्यातील ऐतिहासिक वास्तूंपासून शांत निसर्गरम्य ठिकाणांपर्यंत, येथे प्रत्येक ठिकाणाचा सुंदर अनुभव घ्या.",
        "Pune is a city filled with historical monuments, beautiful natural locations, peaceful lakes, ancient temples and amazing tourist destinations.": "पुणे हे ऐतिहासिक वास्तू, सुंदर निसर्गरम्य ठिकाणे, शांत तलाव, प्राचीन मंदिरे आणि अद्भुत पर्यटनस्थळांनी समृद्ध शहर आहे.",
        "Many beautiful places remain unexplored by visitors. HiddenGems aims to bring these destinations together on one platform and make travel discovery easier.": "अनेक सुंदर ठिकाणे अजूनही पर्यटकांच्या नजरेपासून दूर आहेत. ही ठिकाणे एका व्यासपीठावर आणून प्रवासाचा शोध अधिक सोपा करणे हे हिडनजेम्सचे उद्दिष्ट आहे.",
        "Our platform provides destination information, interactive maps, travel assistance and user reviews to help visitors plan their journeys.": "पर्यटकांना प्रवासाचे नियोजन करता यावे यासाठी आमचे व्यासपीठ पर्यटनस्थळांची माहिती, परस्परसंवादी नकाशे, प्रवास सहाय्य आणि वापरकर्त्यांचे अभिप्राय देते.",
        "START YOUR JOURNEY": "तुमचा प्रवास सुरू करा",
        "Popular Destinations": "लोकप्रिय पर्यटनस्थळे",
        "Explore some beautiful places around Pune.": "पुण्याच्या आसपासची सुंदर ठिकाणे पाहा.",
        "Historical Place": "ऐतिहासिक ठिकाण",
        "Sinhagad Fort": "सिंहगड किल्ला",
        "Pashan Lake": "पाषाण तलाव",
        "Vetal Tekdi": "वेताळ टेकडी",
        "Pune, Maharashtra": "पुणे, महाराष्ट्र",
        "Pune": "पुणे",
        "Nature": "निसर्ग",
        "Explore Places": "ठिकाणे शोधा",
        "Discover All Places": "सर्व ठिकाणे शोधा",
        "WHY HIDDENGEMS?": "हिडनजेम्स का?",
        "Your Travel Discovery Companion": "तुमचा प्रवासाचा साथीदार",
        "Discover Places": "ठिकाणे शोधा",
        "Find hidden and less-explored destinations around Pune.": "पुण्याच्या आसपासची लपलेली आणि कमी परिचित ठिकाणे शोधा.",
        "Interactive Map": "परस्परसंवादी नकाशा",
        "Explore destination locations and plan your journey.": "पर्यटनस्थळे पाहा आणि प्रवासाचे नियोजन करा.",
        "Travel Chatbot": "प्रवास चॅटबॉट",
        "Get assistance with your travel-related questions.": "प्रवासासंबंधी प्रश्नांची मदत मिळवा.",
        "User Reviews": "वापरकर्त्यांचे अभिप्राय",
        "Read ratings and share your travel experiences.": "रेटिंग वाचा आणि तुमचे प्रवासाचे अनुभव शेअर करा.",
        "PLAN YOUR JOURNEY": "तुमच्या प्रवासाचे नियोजन करा",
        "Explore More with HiddenGems": "हिडनजेम्ससोबत अधिक एक्सप्लोर करा",
        "Discover locations and get travel assistance using our special features.": "आमच्या खास सुविधांद्वारे ठिकाणे शोधा आणि प्रवासासाठी मदत मिळवा.",
        "Explore Pune Map": "पुण्याचा नकाशा पाहा",
        "Find tourist destinations, view their locations and get directions.": "पर्यटनस्थळे शोधा, त्यांची ठिकाणे पाहा आणि मार्ग मिळवा.",
        "Open Map →": "नकाशा उघडा →",
        "Ask questions about forts, lakes, temples, history and tourist destinations in Pune.": "पुण्यातील किल्ले, तलाव, मंदिरे, इतिहास आणि पर्यटनस्थळांबद्दल प्रश्न विचारा.",
        "Chat Now →": "आता संवाद साधा →",
        "Quick Links": "महत्त्वाचे दुवे",
        "Account": "खाते",
        "Discover the unexplored beauty of Pune.": "पुण्यातील न पाहिलेला निसर्गसौंदर्याचा ठेवा शोधा.",
        "All Rights Reserved.": "सर्व हक्क राखीव.",
        "DISCOVER THE BEAUTY OF PUNE": "पुण्याचे सौंदर्य शोधा",
        "Explore": "शोधा",
        "Hidden Gems": "लपलेली रत्ने",
        "Discover historic forts, peaceful temples, green landscapes and beautiful places around Pune.": "पुण्याच्या आसपासचे ऐतिहासिक किल्ले, शांत मंदिरे, हिरवेगार निसर्ग आणि सुंदर ठिकाणे शोधा.",
        "YOUR NEXT ADVENTURE": "तुमची पुढील साहसयात्रा",
        "Explore Various Places": "विविध ठिकाणे पाहा",
        "Find a destination that matches your interest.": "तुमच्या आवडीचे पर्यटनस्थळ शोधा.",
        "Places to discover": "शोधण्यासारखी ठिकाणे",
        "Search forts, temples, lakes, places...": "किल्ले, मंदिरे, तलाव आणि ठिकाणे शोधा...",
        "Search": "शोधा",
        "Explore by Category": "वर्गानुसार ठिकाणे पाहा",
        "All Places": "सर्व ठिकाणे",
        "🌍 All Places": "🌍 सर्व ठिकाणे",
        "Forts": "किल्ले",
        "🏰 Forts": "🏰 किल्ले",
        "Waterfalls": "धबधबे",
        "💧 Waterfalls": "💧 धबधबे",
        "Temples": "मंदिरे",
        "🛕 Temples": "🛕 मंदिरे",
        "🌳 Nature": "🌳 निसर्ग",
        "🏛️ Historical": "🏛️ ऐतिहासिक",
        "🪨 Caves": "🪨 लेणी",
        "💧 Lakes": "💧 तलाव",
        "⛰️ Hill Viewpoints": "⛰️ डोंगरावरील दृश्यस्थळे",
        "Historical": "ऐतिहासिक",
        "Caves": "गुहा",
        "Lakes": "तलाव",
        "Hill Viewpoints": "डोंगरावरील दृश्यस्थळे",
        "All Destinations": "सर्व पर्यटनस्थळे",
        "Discover amazing places in and around Pune.": "पुण्यातील आणि आसपासची अद्भुत ठिकाणे शोधा.",
        "Sort places": "ठिकाणे क्रमवारीत लावा",
        "Sort: Default": "क्रमवारी: डीफॉल्ट",
        "Name: A to Z": "नाव: अ ते ज्ञ",
        "Name: Z to A": "नाव: ज्ञ ते अ",
        "Discovering places...": "ठिकाणे शोधत आहे...",
        "Loading destinations...": "ठिकाणे लोड होत आहेत...",
        "Unable to load destinations. Please check that your Node.js server is running.": "ठिकाणे लोड करता आली नाहीत. कृपया Node.js सर्व्हर सुरू आहे का ते तपासा.",
        "No places found": "ठिकाणे सापडली नाहीत",
        "Try another search or select a different category.": "दुसरे शोधशब्द वापरा किंवा वेगळा वर्ग निवडा.",
        "Show All Places": "सर्व ठिकाणे दाखवा",
        "View Details →": "तपशील पाहा →",
        "Close": "बंद करा",
        "About This Place": "या ठिकाणाबद्दल",
        "History and Significance": "इतिहास आणि महत्त्व",
        "Best Time to Visit": "भेट देण्याचा उत्तम काळ",
        "Entry Fee": "प्रवेश शुल्क",
        "Opening Hours": "उघडण्याची वेळ",
        "How to Reach": "कसे पोहोचाल",
        "Travel Tips": "प्रवासासाठी सूचना",
        "View Location on Google Maps ↗": "Google नकाशावर ठिकाण पाहा ↗",
        "View Full Details →": "संपूर्ण माहिती पाहा →",
        "DISCOVER THE DESTINATION": "पर्यटनस्थळाची माहिती",
        "PAST AND HERITAGE": "इतिहास आणि वारसा",
        "History of This Place": "या ठिकाणाचा इतिहास",
        "Historical Background": "ऐतिहासिक पार्श्वभूमी",
        "Important Historical Events": "महत्त्वाच्या ऐतिहासिक घटना",
        "Historical Significance": "ऐतिहासिक महत्त्व",
        "PLAN YOUR VISIT": "भेटीचे नियोजन करा",
        "Visitor Information": "पर्यटकांसाठी माहिती",
        "Closing Hours": "बंद होण्याची वेळ",
        "Visiting Duration": "भेटीसाठी लागणारा वेळ",
        "TRAVEL GUIDE": "प्रवास मार्गदर्शक",
        "BE PREPARED": "तयारी करून या",
        "DID YOU KNOW?": "तुम्हाला माहीत आहे का?",
        "Important Facts": "महत्त्वाची माहिती",
        "← Back to Explore Places": "← ठिकाणांच्या यादीकडे परत जा",
        "DISCOVER THE STORY BEHIND HIDDENGEMS": "हिडनजेम्समागची गोष्ट जाणून घ्या",
        "Discover Pune's": "पुण्याचे",
        "Hidden Beauty": "लपलेले सौंदर्य",
        "HiddenGems is a smart travel discovery platform designed to help visitors explore hidden and less-explored tourist destinations in Pune, Maharashtra.": "हिडनजेम्स हे पुणे, महाराष्ट्रातील लपलेली आणि कमी परिचित पर्यटनस्थळे शोधण्यासाठीचे प्रवास व्यासपीठ आहे.",
        "WHO WE ARE": "आम्ही कोण आहोत",
        "About HiddenGems": "हिडनजेम्सबद्दल",
        "OUR PURPOSE": "आमचा उद्देश",
        "Our Mission and Vision": "आमचे ध्येय आणि दृष्टी",
        "Making the discovery of Pune's hidden destinations simple, informative and enjoyable.": "पुण्यातील लपलेली पर्यटनस्थळे शोधणे सोपे, माहितीपूर्ण आणि आनंददायी करणे.",
        "Our Mission": "आमचे ध्येय",
        "To help people discover lesser-known tourist destinations in Pune by providing useful information, location details and travel guidance.": "उपयुक्त माहिती, ठिकाणांचा तपशील आणि प्रवास मार्गदर्शन देऊन पुण्यातील कमी परिचित पर्यटनस्थळे शोधण्यात लोकांना मदत करणे.",
        "Our Vision": "आमची दृष्टी",
        "To create a useful travel discovery platform that encourages people to explore the beauty, history and culture of Pune.": "पुण्याचे सौंदर्य, इतिहास आणि संस्कृती पाहण्यासाठी लोकांना प्रोत्साहन देणारे उपयुक्त प्रवास व्यासपीठ तयार करणे.",
        "WHAT WE OFFER": "आम्ही काय देतो",
        "Explore Our Features": "आमच्या सुविधा पाहा",
        "Everything you need to discover interesting places around Pune.": "पुण्याच्या आसपासची रोचक ठिकाणे शोधण्यासाठी आवश्यक असलेल्या सर्व सुविधा.",
        "Discover forts, lakes, waterfalls and temples.": "किल्ले, तलाव, धबधबे आणि मंदिरे शोधा.",
        "Find destination locations and plan your route.": "पर्यटनस्थळे शोधा आणि तुमचा मार्ग ठरवा.",
        "Get assistance with your travel-related questions.": "प्रवासासंबंधी प्रश्नांची मदत मिळवा.",
        "Read ratings and share your experiences.": "रेटिंग वाचा आणि तुमचे अनुभव शेअर करा.",
        "THE PEOPLE BEHIND THE PROJECT": "या प्रकल्पामागील मंडळी",
        "Our Project Team": "आमचा प्रकल्प संघ",
        "Developed with the aim of making Pune's hidden destinations easier to discover.": "पुण्यातील लपलेली पर्यटनस्थळे सहज शोधता यावीत या उद्देशाने विकसित केले.",
        "Project Team Member": "प्रकल्प संघ सदस्य",
        "Start Exploring Pune Today!": "आजच पुणे एक्सप्लोर करा!",
        "Discover new places, explore their stories and plan your next adventure with HiddenGems.": "हिडनजेम्ससोबत नवी ठिकाणे शोधा, त्यांच्या गोष्टी जाणून घ्या आणि पुढील साहसयात्रेचे नियोजन करा.",
        "Explore Now": "आता शोधा",
        "Reviews": "अभिप्राय",
        "Explore Pune on Map": "नकाशावर पुणे पाहा",
        "Find hidden places, get directions, and explore Pune.": "लपलेली ठिकाणे शोधा, मार्ग मिळवा आणि पुणे पाहा.",
        "Plan a route": "मार्गाचे नियोजन करा",
        "Your current location or GPS": "तुमचे सध्याचे ठिकाण किंवा GPS",
        "start live location to detect": "ठिकाण शोधण्यासाठी थेट स्थान सुरू करा",
        "Use my current location": "माझे सध्याचे ठिकाण वापरा",
        "Destination": "गंतव्यस्थान",
        "For example, Sinhagad Fort": "उदा. सिंहगड किल्ला",
        "Get Directions": "मार्ग मिळवा",
        "Start Live Location": "थेट स्थान सुरू करा",
        "Open Live Directions in Google Maps": "Google नकाशावर थेट मार्ग उघडा",
        "Stop Tracking": "ट्रॅकिंग थांबवा",
        "Map ready. Start live location to plan a route.": "नकाशा तयार आहे. मार्गासाठी थेट स्थान सुरू करा.",
        "HiddenGems Assistant": "हिडनजेम्स सहाय्यक",
        "Online": "ऑनलाइन",
        "Hello! Welcome to HiddenGems. 👋": "नमस्कार! हिडनजेम्समध्ये आपले स्वागत आहे. 👋",
        "I can help you discover hidden places in Pune.": "पुण्यातील लपलेली ठिकाणे शोधण्यात मी मदत करू शकतो.",
        "Ask me about forts, lakes, temples or nature spots!": "किल्ले, तलाव, मंदिरे किंवा निसर्गरम्य ठिकाणांबद्दल विचारा!",
        "© 2026 HiddenGems Pune. Discover the unexplored beauty of Pune.": "© २०२६ हिडनजेम्स पुणे. पुण्यातील न पाहिलेला निसर्गसौंदर्याचा ठेवा शोधा.",
        "© 2026 HiddenGems | Discover the Hidden Beauty of Pune": "© २०२६ हिडनजेम्स | पुण्याचे लपलेले सौंदर्य शोधा",
        "Ask me anything about Pune...": "पुण्याबद्दल काहीही विचारा...",
        "Send message": "संदेश पाठवा",
        "Welcome Back!": "पुन्हा स्वागत आहे!",
        "Login to your HiddenGems account.": "तुमच्या हिडनजेम्स खात्यात लॉग इन करा.",
        "Email Address": "ईमेल पत्ता",
        "Enter your email": "तुमचा ईमेल टाका",
        "Password": "पासवर्ड",
        "Enter your password": "तुमचा पासवर्ड टाका",
        "Don't have an account?": "खाते नाही?",
        "Register here": "येथे नोंदणी करा",
        "Create Account": "खाते तयार करा",
        "Join HiddenGems and explore beautiful places in Pune.": "हिडनजेम्समध्ये सामील व्हा आणि पुण्यातील सुंदर ठिकाणे पाहा.",
        "Full Name": "पूर्ण नाव",
        "Enter your full name": "तुमचे पूर्ण नाव टाका",
        "Create a password": "पासवर्ड तयार करा",
        "Confirm Password": "पासवर्डची खात्री करा",
        "Confirm your password": "तुमचा पासवर्ड पुन्हा टाका",
        "Already have an account?": "आधीपासून खाते आहे?",
        "Login here": "येथे लॉग इन करा",
        "My Profile": "माझे प्रोफाइल",
        "Manage your personal information": "तुमची वैयक्तिक माहिती व्यवस्थापित करा",
        "Guest User": "अतिथी वापरकर्ता",
        "Edit Profile": "प्रोफाइल संपादित करा",
        "Personal Information": "वैयक्तिक माहिती",
        "Phone Number": "फोन नंबर",
        "Not added": "जोडलेले नाही",
        "Account Information": "खात्याची माहिती",
        "Account Type": "खात्याचा प्रकार",
        "Registered User": "नोंदणीकृत वापरकर्ता",
        "Website": "वेबसाइट",
        "Logout": "लॉग आउट",
        "Save Changes": "बदल जतन करा",
        "Share Your Experience": "तुमचा अनुभव शेअर करा",
        "Explore Pune and share your experience with HiddenGems.": "पुणे एक्सप्लोर करा आणि हिडनजेम्ससोबत तुमचा अनुभव शेअर करा.",
        "Your Name": "तुमचे नाव",
        "Enter your name": "तुमचे नाव टाका",
        "Select Destination": "पर्यटनस्थळ निवडा",
        "Loading destinations...": "पर्यटनस्थळे लोड होत आहेत...",
        "Give Your Rating": "तुमचे रेटिंग द्या",
        "Select your rating": "तुमचे रेटिंग निवडा",
        "Write Your Review": "तुमचा अभिप्राय लिहा",
        "Write your experience about this destination...": "या पर्यटनस्थळाबद्दलचा तुमचा अनुभव लिहा...",
        "Submit Review": "अभिप्राय पाठवा",
        "Visitor Reviews": "पर्यटकांचे अभिप्राय",
        "Select a destination to see its reviews.": "अभिप्राय पाहण्यासाठी पर्यटनस्थळ निवडा.",
        "ADMIN PANEL": "प्रशासक पॅनेल",
        "Dashboard": "डॅशबोर्ड",
        "Manage Places": "ठिकाणे व्यवस्थापित करा",
        "Users": "वापरकर्ते",
        "Admin Dashboard": "प्रशासक डॅशबोर्ड",
        "Welcome to HiddenGems administration": "हिडनजेम्स प्रशासनात आपले स्वागत आहे",
        "Admin": "प्रशासक",
        "Overview": "आढावा",
        "Total Places": "एकूण ठिकाणे",
        "Total Users": "एकूण वापरकर्ते",
        "Categories": "वर्ग",
        "Total Reviews": "एकूण अभिप्राय",
        "Manage Destinations": "पर्यटनस्थळे व्यवस्थापित करा",
        "Add and manage tourist destinations.": "पर्यटनस्थळे जोडा आणि व्यवस्थापित करा.",
        "+ Add New Place": "+ नवीन ठिकाण जोडा",
        "Search places...": "ठिकाणे शोधा...",
        "Place Name": "ठिकाणाचे नाव",
        "Location": "ठिकाण",
        "Category": "वर्ग",
        "Actions": "कृती",
        "Recent Reviews": "अलीकडील अभिप्राय",
        "User reviews will appear here after database integration.": "डेटाबेस जोडल्यावर वापरकर्त्यांचे अभिप्राय येथे दिसतील.",
        "No reviews available in this demo.": "या प्रात्यक्षिकात अभिप्राय उपलब्ध नाहीत.",
        "User Management": "वापरकर्ता व्यवस्थापन",
        "Registered user details will appear here after database integration.": "डेटाबेस जोडल्यावर नोंदणीकृत वापरकर्त्यांची माहिती येथे दिसेल.",
        "User data is not connected yet.": "वापरकर्ता माहिती अद्याप जोडलेली नाही.",
        "Add New Place": "नवीन ठिकाण जोडा",
        "Select Category": "वर्ग निवडा",
        "Fort": "किल्ला",
        "Waterfall": "धबधबा",
        "Temple": "मंदिर",
        "Save Place": "ठिकाण जतन करा",
        "Information not available": "माहिती उपलब्ध नाही",
        "Information not available.": "माहिती उपलब्ध नाही.",
        "Historical information will be updated soon.": "ऐतिहासिक माहिती लवकरच अद्ययावत केली जाईल.",
        "Information will be updated soon.": "माहिती लवकरच अद्ययावत केली जाईल.",
        "Check local weather and visiting conditions.": "स्थानिक हवामान आणि भेटीच्या अटी तपासा.",
        "Check current entry charges": "सध्याचे प्रवेश शुल्क तपासा",
        "Check local opening hours": "स्थानिक उघडण्याच्या वेळा तपासा",
        "Follow local rules and keep the area clean.": "स्थानिक नियम पाळा आणि परिसर स्वच्छ ठेवा.",
        "Loading destination information...": "पर्यटनस्थळाची माहिती लोड होत आहे...",
        "Destination image": "पर्यटनस्थळाचे छायाचित्र",
        "Place image": "ठिकाणाचे छायाचित्र",
        "Image Unavailable": "छायाचित्र उपलब्ध नाही",
        "English": "इंग्रजी",
        "No destinations available": "पर्यटनस्थळे उपलब्ध नाहीत",
        "Unable to load destinations": "पर्यटनस्थळे लोड करता आली नाहीत",
        "No reviews available for this destination.": "या पर्यटनस्थळासाठी अभिप्राय उपलब्ध नाहीत.",
        "Select a destination to view reviews.": "अभिप्राय पाहण्यासाठी पर्यटनस्थळ निवडा.",
        "Loading reviews...": "अभिप्राय लोड होत आहेत...",
        "Unable to load reviews. Please try again.": "अभिप्राय लोड करता आले नाहीत. पुन्हा प्रयत्न करा.",
        "Please login before submitting a review.": "अभिप्राय पाठवण्यापूर्वी लॉग इन करा.",
        "Please select a destination.": "कृपया पर्यटनस्थळ निवडा.",
        "Please select a star rating.": "कृपया स्टार रेटिंग निवडा.",
        "Please write your review.": "कृपया तुमचा अभिप्राय लिहा.",
        "Unable to load destinations. Please check that your Node.js server is running.": "पर्यटनस्थळे लोड करता आली नाहीत. Node.js सर्व्हर सुरू आहे का ते तपासा.",
        "Place not found. Please open the place from Explore Places.": "ठिकाण सापडले नाही. कृपया ठिकाणांच्या यादीतून उघडा.",
        "Place ID is missing in the URL.": "URL मध्ये ठिकाणाचा ID नाही.",
        "Unable to load places from database.": "डेटाबेसमधून ठिकाणे लोड करता आली नाहीत.",
        "Unable to load place details.": "ठिकाणाची माहिती लोड करता आली नाही.",
        "Selected place was not found.": "निवडलेले ठिकाण सापडले नाही.",
        "Server did not respond within 10 seconds. Check your server.": "सर्व्हरने १० सेकंदांत प्रतिसाद दिला नाही. सर्व्हर तपासा.",
        "Cannot connect to the API. Check whether your server is running.": "API शी जोडता आले नाही. सर्व्हर सुरू आहे का ते तपासा.",
        "Showing": "दाखवत आहे",
        "Location permission denied. Allow location access or type a start location.": "स्थानाची परवानगी नाकारली. स्थानाची परवानगी द्या किंवा सुरुवातीचे ठिकाण टाइप करा.",
        "Your location is unavailable. Type a start location instead.": "तुमचे स्थान उपलब्ध नाही. त्याऐवजी सुरुवातीचे ठिकाण टाइप करा.",
        "Location request timed out. Try again or type a start location.": "स्थान मिळवण्याची विनंती कालबाह्य झाली. पुन्हा प्रयत्न करा किंवा सुरुवातीचे ठिकाण टाइप करा.",
        "Live location tracking is already running.": "थेट स्थान ट्रॅकिंग सुरू आहे.",
        "Live location updated. Enter a destination to get a route.": "थेट स्थान अद्ययावत झाले. मार्ग मिळवण्यासाठी गंतव्यस्थान टाका.",
        "Live location tracking stopped.": "थेट स्थान ट्रॅकिंग थांबवले.",
        "Waiting for location permission...": "स्थानाच्या परवानगीची प्रतीक्षा करत आहे...",
        "Route shown. Drive time is estimated and does not include live traffic.": "मार्ग दाखवला आहे. प्रवासाचा वेळ अंदाजे आहे आणि थेट वाहतूक समाविष्ट नाही.",
        "Enter a destination, such as Sinhagad Fort.": "सिंहगड किल्ल्यासारखे गंतव्यस्थान टाका.",
        "Enter a start location or select the GPS button.": "सुरुवातीचे ठिकाण टाका किंवा GPS बटण निवडा.",
        "Finding the locations and calculating the route...": "ठिकाणे शोधून मार्ग मोजत आहे...",
        "Opening Google Maps for driving navigation...": "वाहन मार्गदर्शनासाठी Google नकाशा उघडत आहे...",
        "Map tiles did not load. Check your internet connection.": "नकाशा लोड झाला नाही. इंटरनेट जोडणी तपासा.",
        "This browser does not support location services. Enter a start location instead.": "या ब्राउझरमध्ये स्थान सेवा उपलब्ध नाही. सुरुवातीचे ठिकाण टाइप करा.",
        "Place search is unavailable. Check your internet connection.": "ठिकाण शोधता येत नाही. इंटरनेट जोडणी तपासा.",
        "Could not find that place near Pune. Check the name and try again.": "पुण्याजवळ हे ठिकाण सापडले नाही. नाव तपासून पुन्हा प्रयत्न करा.",
        "Driving route service is unavailable. Check your internet connection.": "वाहन मार्ग सेवा उपलब्ध नाही. इंटरनेट जोडणी तपासा.",
        "No drivable route was found between those locations.": "या ठिकाणांदरम्यान वाहनमार्ग सापडला नाही.",
        "Edit": "संपादित करा",
        "Delete": "हटवा",
        "No destinations found.": "पर्यटनस्थळे सापडली नाहीत.",
        "You can explore Sinhagad Fort and other historic forts around Pune. Sinhagad is known for its history and scenic views.": "पुण्याजवळील सिंहगड आणि इतर ऐतिहासिक किल्ले पाहा. सिंहगड त्याच्या इतिहासासाठी आणि सुंदर दृश्यांसाठी प्रसिद्ध आहे.",
        "Pashan Lake is a popular nature spot in Pune. It is known for birdwatching and peaceful surroundings.": "पाषाण तलाव हे पुण्यातील प्रसिद्ध निसर्गरम्य ठिकाण आहे. येथे पक्षीनिरीक्षण आणि शांत वातावरणाचा आनंद घेता येतो.",
        "You can visit Pataleshwar Cave Temple, a historic rock-cut temple located in Pune.": "पुण्यातील ऐतिहासिक पाताळेश्वर लेणी मंदिराला भेट द्या.",
        "You can explore Vetal Tekdi and Tamhini Ghat for greenery and scenic natural surroundings.": "हिरवाई आणि निसर्गरम्य दृश्यांसाठी वेताळ टेकडी आणि ताम्हिणी घाट पाहा.",
        "Hello! 😊 How can I help you explore Pune today?": "नमस्कार! 😊 आज पुणे एक्सप्लोर करण्यात मी कशी मदत करू?",
        "You're welcome! Enjoy discovering Pune with HiddenGems. 😊": "स्वागत आहे! हिडनजेम्ससोबत पुणे शोधण्याचा आनंद घ्या. 😊",
        "I can help you with forts, lakes, temples and nature places in Pune. Try asking: Suggest some forts in Pune.": "पुण्यातील किल्ले, तलाव, मंदिरे आणि निसर्गरम्य ठिकाणांबद्दल मी मदत करू शकतो. उदा. पुण्यातील काही किल्ले सुचवा.",
        "Login | HiddenGems": "लॉग इन | हिडनजेम्स",
        "Register | HiddenGems": "नोंदणी | हिडनजेम्स",
        "Explore Places | HiddenGems Pune": "ठिकाणे शोधा | हिडनजेम्स पुणे",
        "Place Details | HiddenGems Pune": "ठिकाणाची माहिती | हिडनजेम्स पुणे",
        "My Profile | HiddenGems": "माझे प्रोफाइल | हिडनजेम्स",
        "Reviews | HiddenGems": "अभिप्राय | हिडनजेम्स",
        "HiddenGems | Explore Map": "हिडनजेम्स | नकाशा पाहा",
        "HiddenGems | Chatbot": "हिडनजेम्स | चॅटबॉट",
        "HiddenGems | About Us": "हिडनजेम्स | आमच्याबद्दल",
        "HiddenGems | Admin Dashboard": "हिडनजेम्स | प्रशासक डॅशबोर्ड",
        "HiddenGems | Discover Pune": "हिडनजेम्स | पुणे शोधा",
        "Close navigation menu": "नेव्हिगेशन मेनू बंद करा",
        "Open navigation menu": "नेव्हिगेशन मेनू उघडा"
    };

    const originalText = new WeakMap();
    const originalAttributes = new WeakMap();
    let activeLanguage = "en";
    let applying = false;

    function getSavedLanguage() {
        try {
            return localStorage.getItem("hiddengems-language") === "mr" ? "mr" : "en";
        } catch (error) {
            return "en";
        }
    }

    function translateText(text) {
        const key = text.trim().replace(/\s+/g, " ");
        return translations[key] || text;
    }

    function applyTextNode(node) {
        const current = node.nodeValue;
        if (!current || !current.trim()) {
            return;
        }

        let source = originalText.get(node);
        if (source === undefined ||
            (current.trim() !== source && current.trim() !== translateText(source))) {
            source = current.trim();
            originalText.set(node, source);
        }

        const translated = activeLanguage === "mr"
            ? translateText(source)
            : source;

        if (current.trim() !== translated) {
            const leading = current.match(/^\s*/)[0];
            const trailing = current.match(/\s*$/)[0];
            node.nodeValue = leading + translated + trailing;
        }
    }

    function applyAttribute(element, attribute) {
        const current = element.getAttribute(attribute);
        if (!current) {
            return;
        }

        let saved = originalAttributes.get(element);
        if (!saved) {
            saved = {};
            originalAttributes.set(element, saved);
        }

        const source = saved[attribute];
        if (source === undefined ||
            (current !== source && current !== translateText(source))) {
            saved[attribute] = current;
        }

        const translated = activeLanguage === "mr"
            ? translateText(saved[attribute])
            : saved[attribute];

        if (current !== translated) {
            element.setAttribute(attribute, translated);
        }
    }

    function applyTranslations() {
        if (!document.body) {
            return;
        }

        applying = true;
        document.documentElement.lang = activeLanguage;

        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {
                    const parent = node.parentElement;
                    if (!parent || parent.closest("script, style, textarea, [contenteditable='true']")) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        let node;
        while ((node = walker.nextNode())) {
            applyTextNode(node);
        }

        document.querySelectorAll("input[placeholder], textarea[placeholder], [aria-label], [title]").forEach(element => {
            ["placeholder", "aria-label", "title"].forEach(attribute => {
                applyAttribute(element, attribute);
            });
        });

        const title = document.querySelector("title");
        if (title) {
            const source = title.dataset.originalTitle || title.textContent;
            title.dataset.originalTitle = source;
            title.textContent = activeLanguage === "mr" ? translateText(source) : source;
        }

        const selector = document.getElementById("languageSelect");
        if (selector) {
            selector.value = activeLanguage;
        }

        applying = false;
    }

    function setLanguage(language) {
        activeLanguage = language === "mr" ? "mr" : "en";
        try {
            localStorage.setItem("hiddengems-language", activeLanguage);
        } catch (error) {
            console.warn("Unable to save language preference:", error);
        }
        applyTranslations();
        window.dispatchEvent(new CustomEvent("languagechange", {
            detail: { language: activeLanguage }
        }));
    }

    function addLanguageSelector() {
        let selector = document.getElementById("languageSelect");
        if (!document.getElementById("languageSelectorStyles")) {
            const style = document.createElement("style");
            style.id = "languageSelectorStyles";
            style.textContent = ".language-select{padding:.45rem .65rem;border:1px solid #cbd5cf;border-radius:6px;background:#fff;color:#183d2d;font:inherit;}";
            document.head.appendChild(style);
        }
        if (!selector) {
            selector = document.createElement("select");
            selector.id = "languageSelect";
            selector.className = "language-select";
            selector.setAttribute("aria-label", "Choose language");
            selector.innerHTML = '<option value="en">English</option><option value="mr">मराठी</option>';

            const nav = document.querySelector("header nav");
            const header = document.querySelector("header");
            const parent = nav || header;
            if (parent) {
                parent.appendChild(selector);
            } else {
                selector.style.cssText = "position:fixed;top:1rem;right:1rem;z-index:10000;";
                document.body.appendChild(selector);
            }
        }

        selector.addEventListener("change", function () {
            setLanguage(selector.value);
        });
    }

    window.Language = {
        getLanguage: function () {
            return activeLanguage;
        },
        t: function (text) {
            return activeLanguage === "mr" ? translateText(text) : text;
        },
        setLanguage: setLanguage,
        refresh: applyTranslations
    };

    activeLanguage = getSavedLanguage();
    addLanguageSelector();
    applyTranslations();

    const observer = new MutationObserver(function (mutations) {
        if (applying) {
            return;
        }
        mutations.forEach(function (mutation) {
            if (mutation.type === "characterData") {
                applyTextNode(mutation.target);
            } else {
                mutation.addedNodes.forEach(function (addedNode) {
                    if (addedNode.nodeType === Node.TEXT_NODE) {
                        applyTextNode(addedNode);
                    } else if (addedNode.nodeType === Node.ELEMENT_NODE) {
                        const walker = document.createTreeWalker(addedNode, NodeFilter.SHOW_TEXT);
                        let textNode;
                        while ((textNode = walker.nextNode())) {
                            applyTextNode(textNode);
                        }
                        if (addedNode.matches("input[placeholder], textarea[placeholder], [aria-label], [title]")) {
                            ["placeholder", "aria-label", "title"].forEach(attribute => {
                                applyAttribute(addedNode, attribute);
                            });
                        }
                        addedNode.querySelectorAll("input[placeholder], textarea[placeholder], [aria-label], [title]").forEach(element => {
                            ["placeholder", "aria-label", "title"].forEach(attribute => {
                                applyAttribute(element, attribute);
                            });
                        });
                    }
                });
            }
        });
    });

    observer.observe(document.body, {
        childList: true,
        characterData: true,
        subtree: true
    });
})();
