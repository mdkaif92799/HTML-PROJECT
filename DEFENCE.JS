// Placeholder Firebase Configurations
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Modal Display Systems
const modal = document.getElementById("loginModal");
const closeBtn = document.getElementById("closeLogin");
const signInContainer = document.getElementById("signInContainer");
const signUpContainer = document.getElementById("signUpContainer");

document.getElementById("openLogin").onclick = () => { 
    signInContainer.style.display="block"; 
    signUpContainer.style.display="none"; 
    modal.style.display="block"; 
};

document.getElementById("openSignup").onclick = () => { 
    signInContainer.style.display="none"; 
    signUpContainer.style.display="block"; 
    modal.style.display="block"; 
};

document.getElementById("goToSignUp").onclick = () => { 
    signInContainer.style.display="none"; 
    signUpContainer.style.display="block"; 
};

document.getElementById("goToSignIn").onclick = () => { 
    signUpContainer.style.display="none"; 
    signInContainer.style.display="block"; 
};

closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (e) => { 
    if (e.target == modal) modal.style.display = "none"; 
};

// Core Realtime Search Processing Logic
const searchIconBtn = document.getElementById("searchIconBtn");
const searchBarWrapper = document.getElementById("searchBarWrapper");
const mainSearchInput = document.getElementById("mainSearchInput");
const profileBlocks = document.querySelectorAll(".deep-profile-block");
const noResultsMessage = document.getElementById("noResultsMessage");

searchIconBtn.onclick = function() {
    if(searchBarWrapper.style.display === "flex") {
        searchBarWrapper.style.display = "none";
        mainSearchInput.value = "";
        filterLinks();
    } else {
        searchBarWrapper.style.display = "flex";
        mainSearchInput.focus();
    }
};

mainSearchInput.onkeyup = filterLinks;

function filterLinks() {
    const filterValue = mainSearchInput.value.toLowerCase().trim();
    let hasVisibleItems = false;

    profileBlocks.forEach(block => {
        const keywords = block.getAttribute("data-keywords") || "";
        const text = block.innerText.toLowerCase();
        
        if (text.includes(filterValue) || keywords.includes(filterValue)) {
            block.style.display = "block";
            hasVisibleItems = true;
        } else {
            block.style.display = "none";
        }
    });
    noResultsMessage.style.display = hasVisibleItems ? "none" : "block";
}

// Support Desk Form Event Handling
document.getElementById("supportEnquiryForm").onsubmit = function(e) {
    e.preventDefault();
    alert("Processing complete. Your strategic inquiry or platform feedback has been submitted to MD KAIF Support Desk.");
    this.reset();
};

// Accordion Management Framework (FAQ)
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const answer = item.querySelector('.faq-answer');
        
        if(item.classList.contains('active')) {
            item.classList.remove('active');
            answer.style.maxHeight = '0';
        } else {
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = '0';
            });
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

// Scroll Tracking Interface (Back to Top Button)
const backToTopBtn = document.getElementById("backToTopBtn");
window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
};

// Firebase Identity Submissions
document.getElementById("signUpForm").onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById("signUpName").value;
    auth.createUserWithEmailAndPassword(document.getElementById("signUpUserId").value, document.getElementById("signUpPass").value).then((res) => {
        res.user.updateProfile({ displayName: name }).then(() => {
            alert("Registration Successful! Proceeding to Sign In Terminal.");
            document.getElementById("goToSignIn").click();
        });
    }).catch((err) => alert(err.message));
};

document.getElementById("signInForm").onsubmit = function(e) {
    e.preventDefault();
    auth.signInWithEmailAndPassword(document.getElementById("signInUser").value, document.getElementById("signInPass").value).then(() => {
        alert("Authentication Clear. System Active!");
        modal.style.display = "none";
    }).catch((err) => alert(err.message));
};