// src/OtherPages/PeoplePage.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './Peoplepage.css';
import gutsModel from '../assets/people/model/guts1.glb';
// ==========================================
// VITE ASSET HELPER FUNCTION
// ==========================================
const getImg = (name) => {
  return new URL(`../assets/people/${name}`, import.meta.url).href;
};

// ==========================================
// 1. DATA
// ==========================================
const CARDS_DATA = [
  { title: "director", name: "Prof. Krishnan Baskar", email: "director@iiitmanipur.ac.in", bg: getImg("director.webp") },
  { title: "chief guest", name: "Surrounded by the faces of the damned", email: "waiting for the feast to begin.", bg: getImg("guest_image.webp") },
  { title: "registrar", name: "Dr Nongmeikapam Kishorjit Singh", email: "kishorjit@iiitmanipur.ac.in", bg: getImg("Kishorjit.webp") },
  { title: "student affairs", name: "Dr. Akoijam Malemnganbi", email: "akoijam@iiitmanipur.ac.in", bg: getImg("Malemnganbi.webp") },
  { title: "Vice President Gymkhana", name: "S Naveen", email: "snav230102026@iiitmanipur.ac.in", bg: getImg("2026.webp") },
  { title: "hostel affairs", name: "Aman Sen", email: "aman230101026@iiitmanipur.ac.in", bg: getImg("1026.webp") },
  { title: "sports secretary", name: "Muhammad Nehal", email: "muha230101048@iiitmanipur.ac.in", bg: getImg("1048.webp") },
  { title: "technical secretary", name: "Puneet Kumar", email: "pune230101025@iiitmanipur.ac.in", bg: getImg("1025.webp") },
  { title: "cultural secretary", name: "Suman Kumar", email: "suma230102060@iiitmanipur.ac.in", bg: getImg("2060.webp") }
];

const TEAM_DATA = {
    dac: {
        heading: { name: "design and creative team" },
        leader: { name: "Rahul Sharma", contact: "rahu230103021@iiitmanipur.ac.in | +916396165371", photo: getImg("3021.webp") },
        colead: [
            { name: "Trishansh verma", role: "tris230101068@iiitmanipur.ac.in", photo: getImg("1068.webp") },
            { name: "Aryan Singhvishesh", role: "arya240102006@iiitmanipur.ac.in", photo: getImg("2006.webp") },
            { name: "Yogita", role: "yogi230101091@iiitmanipur.ac.in", photo: getImg("1091.webp") }
        ],
        members: [
            { name: "Sanjeev Singh", role: "sanj240101002@iiitmanipur.ac.in" },
            { name: "Harshit kumar", role: "hars240101005@iiitmanipur.ac.in" },
            { name: "Anant Bhardwaj", role: "anan240101007@iiitmanipur.ac.in" },
            { name: "Sahil", role: "sahi240102015@iiitmanipur.ac.in" },
            { name: "Harshit Mishra", role: "hars230101065@iiitmanipur.ac.in" },
            { name: "Deepak Raj", role: "deep240102003@iiitmanipur.ac.in" },
            { name: "Utkarsh Singh", role: "utka240101014@iiitmanipur.ac.in" },
            { name: "Saharsh", role: "saha240104014@iiitmanipur.ac.in" },
            { name: "Ananya Anand", role: "ananya252030@iiitmanipur.ac.in" },
            { name: "Anshika Sharma", role: "anshika251046@iiitmanipur.ac.in" },
            { name: "Kumari Sakshi", role: "kumari254049@iiitmanipur.ac.in" }
        ]
    },
    pao: {
        heading: { name: "PR and outreach team" },
        leader: { name: "Karthik", contact: "thir230101007@iiitmanipur.ac.in | +919392268820", photo: getImg("1007.webp") },
        colead: [
            { name: "Pratham Gupta", role: "prat230103034@iiitmanipur.ac.in", photo: getImg("3034.webp") },
            { name: "Mansi Dubey", role: "mans240101093@iiitmanipur.ac.in", photo: getImg("1093.webp") },
            { name: "Alok Kumar", role: "alok240101051@iiitmanipur.ac.in", photo: getImg("1051.webp") },
            { name: "Lavish Sadhwani", role: "lavi230102040@iiitmanipur.ac.in", photo: getImg("2040.webp") },
            { name: "Nikhil Raj", role: "nikh240103026@iiitmanipur.ac.in", photo: getImg("3026.webp") }
        ],
        members: [
            { name: "SHIVAM KUMAR", role: "shiv230102021@iiitmanipur.ac.in" },
            { name: "Shivu K C M", role: "shiv230101074@iiitmanipur.ac.in" },
            { name: "Arnav Tripathi", role: "arna230101077@iiitmanipur.ac.in" },
            { name: "Himanshu Raj", role: "hima230101084@iiitmanipur.ac.in" },
            { name: "Jessu Raju", role: "bano230104022@iiitmanipur.ac.in" },
            { name: "Sachin kumar", role: "sach230101092@iiitmanipur.ac.in" },
            { name: "Swapnil Chate", role: "swap230102012@iiitmanipur.ac.in" },
            { name: "DIXANT SONI", role: "dixa230103029@iiitmanipur.ac.in" },
            { name: "Anshul yadav", role: "ansh240102052@iiitmanipur.ac.in" },
            { name: "Srushti", role: "shru240102074@iiitmanipur.ac.in" },
            { name: "Nimisha Rai", role: "nimi240104009@iiitmanipur.ac.in" },
            { name: "Charan", role: "katta240104023@iiitmanipur.ac.in" },
            { name: "Dhanireddy Vijayalakshmi Sai", role: "dhanireddy255030@iiitmanipur.ac.in" },
            { name: "Apurva Chandulalsa Dhalkari", role: "apurva253049@iiitmanipur.ac.in" },
            { name: "shaloni Gupta", role: "shaloni254020@iiitmanipur.ac.in" },
            { name: "Abhinav jha", role: "abhinav254028@iiitmanipur.ac.in" },
            { name: "Keshav Israni", role: "kesh230101090@iiitmanipur.ac.in", photo: getImg("1090.webp") },
            { name: "Kushaljeet Singh Arora", role: "kush230101035@iiitmanipur.ac.in" }
        ]
    },
    spons: {
        heading: { name: "sponsorship team" },
        leader: { name: "Avvaru Naga Prabhas", contact: "avva230101015@iiitmanipur.ac.in | +919398238042", photo: getImg("1015.webp") },
        colead: [
            { name: "EESH SAXENA", role: "eesh230101032@iiitmanipur.ac.in", photo: getImg("1032.webp") },
            { name: "Leimapokpam Shenita Devi", role: "leim240102051@iiitmanipur.ac.in", photo: getImg("2051.webp") }
        ],
        members: [
            { name: "Deepak Raj", role: "deep240102003@iiitmanipur.ac.in" },
            { name: "Akanksha Maurya", role: "akan240102010@iiitmanipur.ac.in" },
            { name: "Anamika Tirkey", role: "anam240102037@iiitmanipur.ac.in" },
            { name: "Rishu raj", role: "rish240102039@iiitmanipur.ac.in" },
            { name: "Anjeet Kumar", role: "anje240102043@iiitmanipur.ac.in" },
            { name: "Harshvardhan", role: "hars240102044@iiitmanipur.ac.in" },
            { name: "Love yadav", role: "love240103038@iiitmanipur.ac.in" },
            { name: "Kushagra Verma", role: "kush240104004@iiitmanipur.ac.in" },
            { name: "Vivek Mishra", role: "vive240104008@iiitmanipur.ac.in" },
            { name: "Devraj jat", role: "devraj253042@iiitmanipur.ac.in" },
            { name: "Harsh Kumar", role: "harsh253094@iiitmanipur.ac.in" },
            { name: "Yash vikas jagadale", role: "jagadale254058@iiitmanipur.ac.in" }
        ]
    },
    tech: {
        heading: { name: "Technical team" },
        leader: { name: "Shivam Kumar", contact: "shiv230102037@iiitmanipur.ac.in | +918826314381", photo: getImg("2037.webp") },
        colead: [
            { name: "Ujjwal Kumar", role: "ujjw230104028@iiitmanipur.ac.in", photo: getImg("4028.webp") },
            { name: "Saloni Kumari", role: "salo240101054@iiitmanipur.ac.in", photo: getImg("1054.webp") }
        ],
        members: [
            { name: "Aman Chahar", role: "aman240103033@iiitmanipur.ac.in" },
            { name: "Tanmay Jasu", role: "tanmay252053@iiitmanipur.ac.in" },
            { name: "Retesh Mourya", role: "rete230101020@iiitmanipur.ac.in" },
            { name: "Aarav Sri Krishan", role: "aara240102071@iiitmanipur.ac.in" },
            { name: "Kumar Gaurav", role: "kuma240101101@iiitmanipur.ac.in" },
            { name: "Anuj Rewar", role: "anuj240103017@iiitmanipur.ac.in" },
            { name: "Saurabh sati", role: "saur240103024@iiitmanipur.ac.in" },
            { name: "Lakshit Khandal", role: "laks240102067@iiitmanipur.ac.in" },
            { name: "Saptaparno Chatterjee", role: "saptaparno256006@iiitmanipur.ac.in" },
            { name: "Shaurya Gupta", role: "shaurya253004@iiitmanipur.ac.in" },
            { name: "Alok Singh", role: "alok251074@iiitmanipur.ac.in" },
            { name: "Arihant Mishra", role: "arihant251072@iiitmanipur.ac.in" },
            { name: "RISHABH CHAUHAN", role: "rishabh251003@iiitmanipur.ac.in" },
            { name: "ZAIRIK QURESHI", role: "zairik253070@iiitmanipur.ac.in" },
            { name: "Ashutosh Kumar Mehta", role: "ashutosh252052@iiitmanipur.ac.in" },
            { name: "Sanket sunil singh", role: "sanket254016@iiitmanipur.ac.in" },
            { name: "Bibaswan Sarkar", role: "bibaswan256033@iiitmanipur.ac.in" },
            { name: "Abhinav", role: "abhinav251036@iiitmanipur.ac.in" },
            { name: "Dipali", role: "dipali254048@iiitmanipur.ac.in" },
            { name: "Shiwani Anand", role: "shiwani254041@iiitmanipur.ac.in" },
            { name: "Pranavi Pathak", role: "pranavi252035@iiitmanipur.ac.in" },
            { name: "Anuj Gupta", role: "anuj230102064@iiitmanipur.ac.in" },
            { name: "Lipranj Dharwal", role: "lipr230104014@iiitmanipur.ac.in" },
            { name: "Aditya Sharma", role: "adit230102059@iiitmanipur.ac.in" },
            { name: "Shree Venkat", role: "eluv230104024@iiitmanipur.ac.in" },
            { name: "Aryan Asit", role: "arya230104007@iiitmanipur.ac.in" },
            { name: "Krishna Anand", role: "kris230101082@iiitmanipur.ac.in" },
            { name: "Arjeet Singh", role: "arje230101078@iiitmanipur.ac.in" },
            { name: "Ankit Joshi", role: "anki2301040009@iiitmanipur.ac.in" },
            { name: "Siddhardhareddy duggu", role: "sidd230104006@iiitmanipur.ac.in" },
            { name: "Aryan", role: "aryan251008@iiitmanipur.ac.in" },
            { name: "Akshat Chaturvedi", role: "aksh240102059@iiitmanipur.ac.in" }
        ]
    },
    cstm: {
        heading: { name: "Management team" },
        leader: { name: "Aniket Raj", contact: "anik230103030@iiitmanipur.ac.in | +917900905797", photo: getImg("3030.webp") },
        colead: [
            { name: "Aishwary Raj", role: "aish230104023@iiitmanipur.ac.in", photo: getImg("4023.webp") },
            { name: "Rinyin", role: "rinyin251087@iiitmanipur.ac.in", photo: getImg("1087.webp") }
        ],
        members: [
            { name: "Devesh Dixit", role: "deve230101036@iiitmanipur.ac.in" },
            { name: "Shobhit Mishra", role: "shob230101046@iiitmanipur.ac.in" },
            { name: "Lakshya Singh", role: "laks230103012@iiitmanipur.ac.in" },
            { name: "Swapnil Yadav", role: "swap230103015@iiitmanipur.ac.in" },
            { name: "Arunendra Tripathi", role: "arun230103016@iiitmanipur.ac.in" },
            { name: "Priya singh", role: "priy240102001@iiitmanipur.ac.in" },
            { name: "KUMAR ADITYA", role: "kuma240102019@iiitmanipur.ac.in" },
            { name: "Akib Aftab", role: "akib240103010@iiitmanipur.ac.in" },
            { name: "Ashutosh Tripathi", role: "ashutosh251017@iiitmanipur.ac.in" },
            { name: "SONU KUMAR CHAUDHARY", role: "sonu251039@iiitmanipur.ac.in" },
            { name: "Nomee Singh", role: "nomee251067@iiitmanipur.ac.in" },
            { name: "Soumya Singh", role: "soumya251079@iiitmanipur.ac.in" },
            { name: "Muskan", role: "muskan251088@iiitmanipur.ac.in" },
            { name: "ARYAN GOSWAMI", role: "aryan252018@iiitmanipur.ac.in" },
            { name: "Divyanshu kumar", role: "divyanshu252044@iiitmanipur.ac.in" },
            { name: "Prince Kumar", role: "prince252045@iiitmanipur.ac.in" },
            { name: "Kriti Raj", role: "kriti252046@iiitmanipur.ac.in" },
            { name: "Rohit khokhar", role: "rohit253036@iiitmanipur.ac.in" },
            { name: "ROUNAK KUMAR", role: "rounak254018@iiitmanipur.ac.in" },
            { name: "Aman Singh", role: "aman254045@iiitmanipur.ac.in" },
            { name: "Dipali", role: "dipali254048@iiitmanipur.ac.in" }
        ]
    },
    cege: {
        heading: { name: "Cultural events and Guest reception team" },
        leader: { name: "Harshit Mishra", contact: "hars230101065@iiitmanipur.ac.in | +919628492644", photo: getImg("1065.webp") },
        colead: [{ name: "Aditi Singh", role: "adit230101066@iiitmanipur.ac.in", photo: getImg("1066.webp") },
                { name: "Piyush prasad", role: "piyu230102065@iiitmanipur.ac.in",photo: getImg("2065.webp") },],
        members: [
            { name: "Alok Singh", role: "alok251074@iiitmanipur.ac.in" },
            { name: "Jhansi Rani Majhi", role: "jhansi255029@iiitmanipur.ac.in" },
            { name: "RISHU RAJ", role: "rish240102028@iiitmanipur.ac.in" },
            { name: "Keshav Israni", role: "kesh230101090@iiitmanipur.ac.in"},
            { name: "Ashok Godara", role: "asho240102009@iiitmanipur.ac.in" },
            { name: "Rachit Srivastava", role: "rach230101085@iiitmanipur.ac.in" },
            { name: "SINTU RAY", role: "Sint240104015@iiitmanipur.ac.in" },
            { name: "Smruti Sudha Sahu", role: "smruti252037@iiitmanipur.ac.in" },
            { name: "Arunima Das", role: "arun230101011@iiitmanipur.ac.in" },
            { name: "Devika", role: "devi230101083@iiitmanipur.ac.in" },
            { name: "Aishwarya Sharma", role: "aish240101088@iiitmanipur.ac.in" },
            { name: "Aarav Joshi", role: "aarav253039@iiitmanipur.ac.in" },
            { name: "Siddhi Singh Rajput", role: "siddhi254030@iiitmanipur.ac.in" },
            { name: "Utkarsh Jha", role: "utkarsh251084@iiitmanipur.ac.in" },
            { name: "Saksham Gupta", role: "saksham251081@iiitmanipur.ac.in" }
        ]
    },
    soeh: {
        heading: { name: "Stall organizing, Event handling Team" },
        leader: { name: "Sandeep Kumar Saini", contact: "sand230101029@iiitmanipur.ac.in | +917850832958", photo: getImg("1029.webp") },
        colead: [
            { name: "Nancy", role: "nanc240101052@iiitmanipur.ac.in", photo: getImg("1052.webp") },
            { name: "Rishi Babu", role: "rishi253084@iiitmanipur.ac.in", photo: getImg("3084.webp") }
        ],
        members: [
            { name: "Abhay", role: "abhay252014@iiitmanipur.ac.in" },
            { name: "Nabajit Das", role: "nabajit253027@iiitmanipur.ac.in" },
            { name: "Ujjwal Tiwari", role: "ujjwal253071@iiitmanipur.ac.in" },
            { name: "Shaurya Singh", role: "shaurya253074@iiitmanipur.ac.in" },
            { name: "Piyush yadav", role: "piyush253078@iiitmanipur.ac.in" },
            { name: "Ankit Yadav", role: "ankit254053@iiitmanipur.ac.in" }
        ]
    },
  ct: {
        heading: { name: "content Team" },
        leader: { name: "Aabhash Mukherjee ", contact: "aabh230104005@iiitmanipur.ac.in | +919369435594", photo: getImg("4005.webp") },
        colead: [
            { name: "Anussha Yadav", role: "anus230102053@iiitmanipur.ac.in", photo: getImg("2053.webp") }
        ],
        members: [
            { name: "Arpita Kumari", role: "arpi230102049@iiitmanipur.ac.in" },
            { name: "Divyansh Rathore", role: "divy230103005@iiitmanipur.ac.in" },
            { name: "Nishant Singh ", role: "nish240102070@iiitmanipur.ac.in" },
            { name: "Ishan Narayan Shukla ", role: "ishan256022@iiitmanipur.ac.in" }
        ]
    },
    website: {
        heading: { name: "Website Team" },
        members: [
            { name: "Aryan Singhvishesh", role: "arya240102006@iiitmanipur.ac.in" },
            { name: "Sanjeev Singh", role: "sanj240101002@iiitmanipur.ac.in" },
            { name: "Harshit kumar", role: "hars240101005@iiitmanipur.ac.in" },
            { name: "Sahil", role: "sahi240102015@iiitmanipur.ac.in" },
            { name: "Anant Bhardwaj", role: "anan240101007@iiitmanipur.ac.in" }
        ]
    }
};

const WEBSITE_SLIDER_BGS = [
    getImg('guts.webp'), getImg('griffith.webp'), getImg('casca.webp'), getImg('skull.webp'), getImg('zodd.webp')
];

// ==========================================
// 2. HELPER COMPONENTS
// ==========================================
const ProfileCard = ({ data }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (window.innerWidth <= 768) return;
        const card = cardRef.current;
        if (card.dataset.snapping === 'true') return;
        const rect = card.getBoundingClientRect();
        const rotateX = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -12;
        const rotateY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 12;
        card.style.transition = 'transform 0.1s ease-out';
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    };

    const handleMouseLeave = () => {
        if (window.innerWidth <= 768) return;
        const card = cardRef.current;
        card.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    };

    const handleMouseEnter = () => {
        if (window.innerWidth <= 768) return;
        const card = cardRef.current;
        card.dataset.snapping = 'true';
        card.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1.05, 1.05, 1.05)`;
        setTimeout(() => card.dataset.snapping = 'false', 400);
    };

    return (
        <div className="card-wrapper">
            <div ref={cardRef} className="profile-card" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onMouseEnter={handleMouseEnter}>
                <div className="card-bg" style={{ backgroundImage: `url(${data.bg})`, objectFit: 'cover' }}></div>
                <div className="card-sheen"></div>
                <div className="card-border-details"></div>
                <div className="card-content">
                    <div className="card-title">{data.title}</div>
                    <div className="card-desc">{data.name}</div>
                    <div className="card-desc">{data.email}</div>
                </div>
            </div>
        </div>
    );
};

// ==========================================
// 3. MAIN COMPONENT
// ==========================================
const PeoplePage = () => {
    const navigate = useNavigate();
    const bloodContainerRef = useRef(null);
    const gridRef = useRef(null);
    const sliderRef = useRef(null);

    const [activeTeamKey, setActiveTeamKey] = useState(null);
    const activeTeam = activeTeamKey ? TEAM_DATA[activeTeamKey] : null;

    // Load Model Viewer Script once
    useEffect(() => {
        if (!document.querySelector('script[src*="model-viewer"]')) {
            const script = document.createElement('script');
            script.type = 'module';
            script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js';
            document.head.appendChild(script);
        }
        window.scrollTo(0,0);
    }, []);

    // Intersection Observers for fade-ins
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('show'); });
        }, { threshold: 0.1 });

        // Set timeout ensures the DOM has rendered before we try to select elements
        setTimeout(() => {
            document.querySelectorAll('.card-wrapper, .team-section-wrapper, .people-footer').forEach((el) => observer.observe(el));
            
            const mobileCardObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (window.innerWidth <= 768) {
                        if (entry.isIntersecting) entry.target.classList.add('in-view');
                        else entry.target.classList.remove('in-view');
                    }
                });
            }, { rootMargin: '-30% 0px -30% 0px', threshold: 0 });
    
            document.querySelectorAll('.profile-card').forEach(card => mobileCardObserver.observe(card));
        }, 100);

        return () => { observer.disconnect(); }
    }, []);

    // Raining Blood Effect
    useEffect(() => {
        const container = bloodContainerRef.current;
        if (!container) return;

        const interval = setInterval(() => {
            const drop = document.createElement('div');
            drop.className = 'blood-drop';
            drop.style.width = Math.random() * 2 + 1 + 'px';
            drop.style.height = Math.random() * 15 + 10 + 'px';
            drop.style.left = Math.random() * 100 + 'vw';
            drop.style.animation = `rainBlood ${Math.random() * 2 + 1.5}s linear forwards`;
            container.appendChild(drop);
            setTimeout(() => { if (container && container.contains(drop)) drop.remove() }, 4000);
        }, 70);

        return () => clearInterval(interval);
    }, []);

    // Auto Scroll Logic
    const [isAutoScrolling, setIsAutoScrolling] = useState(true);
    const scrollIntervalRef = useRef(null);
    const resumeTimerRef = useRef(null);

    const startAutoScroll = useCallback(() => {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = setInterval(() => {
            const grid = gridRef.current;
            if (!grid) return;
            if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 10) {
                grid.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                grid.scrollBy({ left: grid.clientWidth * 0.8, behavior: 'smooth' });
            }
        }, 4000);
    }, []);

    const stopAutoScroll = useCallback(() => {
        clearInterval(scrollIntervalRef.current);
        clearTimeout(resumeTimerRef.current);
    }, []);

    const requestResume = useCallback(() => {
        clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = setTimeout(startAutoScroll, 1500);
    }, [startAutoScroll]);

    useEffect(() => {
        if (isAutoScrolling) startAutoScroll();
        else stopAutoScroll();
        return () => stopAutoScroll();
    }, [isAutoScrolling, startAutoScroll, stopAutoScroll]);

    const scrollGrid = (direction) => {
        const grid = gridRef.current;
        if (!grid) return;
        grid.scrollBy({ left: direction * (grid.clientWidth * 0.8), behavior: 'smooth' });
        requestResume();
    };

    // 3D Slider Rotation Logic (Website Team)
    useEffect(() => {
        if (activeTeamKey !== 'website') return;
        const slider = sliderRef.current;
        if (!slider) return;

        let rotation = 0;
        let startX = 0;
        let isDragging = false;
        let autoRotateInterval;
        let resumeTimer;

        const startAuto = () => {
            clearInterval(autoRotateInterval);
            autoRotateInterval = setInterval(() => {
                rotation += 0.5;
                slider.style.transform = `perspective(1200px) rotateY(${rotation}deg)`;
            }, 30);
        };
        const stopAll = () => { clearInterval(autoRotateInterval); clearTimeout(resumeTimer); };

        const handleTouchStart = (e) => { stopAll(); startX = e.touches[0].clientX; isDragging = true; slider.style.transition = 'none'; };
        const handleTouchMove = (e) => {
            if (!isDragging) return;
            rotation -= (startX - e.touches[0].clientX) * 0.5;
            slider.style.transform = `perspective(1200px) rotateY(${rotation}deg)`;
            startX = e.touches[0].clientX;
        };
        const handleTouchEnd = () => { isDragging = false; slider.style.transition = 'transform 0.8s ease-out'; resumeTimer = setTimeout(startAuto, 3000); };
        const handleWheel = (e) => { stopAll(); rotation += e.deltaY * 0.2; slider.style.transform = `perspective(1200px) rotateY(${rotation}deg)`; resumeTimer = setTimeout(startAuto, 3000); };

        const container = slider.parentElement;
        container.addEventListener('touchstart', handleTouchStart, { passive: true });
        container.addEventListener('touchmove', handleTouchMove, { passive: true });
        container.addEventListener('touchend', handleTouchEnd);
        container.addEventListener('wheel', handleWheel, { passive: true });

        startAuto();

        return () => {
            stopAll();
            container.removeEventListener('touchstart', handleTouchStart);
            container.removeEventListener('touchmove', handleTouchMove);
            container.removeEventListener('touchend', handleTouchEnd);
            container.removeEventListener('wheel', handleWheel);
        }
    }, [activeTeamKey]);

    return (
        <div className="people-page-container">
            {/* Nav Back Button & Brand */}
            <a
  href="https://developer-chi-six.vercel.app/"
  className="brand-container"
  target="_blank"
  rel="noopener noreferrer"
>
  <img
    src={getImg('noFilter.webp')}
    alt="Brand of Sacrifice"
    className="brand-image"
  />
</a>

            <header className="people-header">
                <div className="blood-container" ref={bloodContainerRef}></div>
                <img src={getImg('guts_eclipse_compressed.jpg')} alt="Berserk Eclipse" className="hero-img" />
                <div className="hero-overlay">
                    <h1>people</h1><br />
                    <p className="subtitle">IIIT Manipur</p>
                </div>
            </header>

            <div className="content-container">
                {/* Horizontal Scroll Area */}
                <div className="horizontal-scroll-wrapper">
                    <button className="nav-btn left-btn" onClick={() => scrollGrid(-1)}>&#10094;</button>
                    <div 
                        className="cards-grid" 
                        ref={gridRef}
                        onMouseEnter={stopAutoScroll}
                        onMouseLeave={requestResume}
                        onTouchStart={stopAutoScroll}
                        onTouchEnd={requestResume}
                    >
                        {CARDS_DATA.map((card, index) => (
                            <ProfileCard key={index} data={card} />
                        ))}
                    </div>
                    <button className="nav-btn right-btn" onClick={() => scrollGrid(1)}>&#10095;</button>
                </div>

                {/* Team Section */}
                <div className="team-section-wrapper">
                    <div className="team-section">
                        <div className="team-title">Band of the Hawks</div>
                        <img src={getImg('guts-leaning.png')} alt="Guts Leaning" className="guts-leaning-img" />
                        <div className="tags-container">
                            {Object.entries(TEAM_DATA).map(([key, data]) => (
                                <button key={key} className="tag" onClick={() => { setActiveTeamKey(key); document.body.classList.add('no-scroll'); }}>
                                    {data.heading.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Overlay Modal */}
            <div className={`team-overlay ${activeTeamKey ? 'active' : ''}`} onClick={(e) => { if(e.target.classList.contains('team-overlay')) { setActiveTeamKey(null); document.body.classList.remove('no-scroll');} }}>
                <button className="close-btn" onClick={() => { setActiveTeamKey(null); document.body.classList.remove('no-scroll'); }}>&times;</button>
                
                <div className="overlay-content">
                    <h2 id="overlayTitle">{activeTeam?.heading.name.toUpperCase()}</h2>
                    
                    {activeTeamKey === 'website' && (
                        <div className="slider-container">
                            <div className="center-model">
                                <model-viewer src={gutsModel} autoplay animation-name="*" disable-zoom interaction-prompt="none" camera-orbit="-10deg 90deg 105%" camera-controls></model-viewer>
                            </div>
                            <div className="slider" ref={sliderRef} style={{ '--quantity': activeTeam.members.length }}>
                                {activeTeam.members.map((m, idx) => (
                                    <div key={idx} className="item" style={{ 
                                        '--position': idx + 1, 
                                        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95) 5%, rgba(0,0,0,0.4) 50%, transparent 100%), url('${WEBSITE_SLIDER_BGS[idx % WEBSITE_SLIDER_BGS.length]}')` 
                                    }}>
                                        <span className="slider-member-name">{m.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTeamKey !== 'website' && activeTeam && (
                        <div className="members-grid">
                            {activeTeam.leader && (
                                <div className="leader-banner">
                                    <img src={activeTeam.leader.photo || getImg('default-avatar.jpg')} className="leader-photo" alt="" style={{ objectFit: 'cover' }} />
                                    <div>
                                        <h3>LEADER: {activeTeam.leader.name}</h3>
                                        <div className="leader-contact">CONTACT: {activeTeam.leader.contact}</div>
                                    </div>
                                </div>
                            )}
                            {activeTeam.colead && activeTeam.colead.map((k, idx) => (
                                <div key={idx} className="leader-banner">
                                    <img src={k.photo || getImg('default-avatar.jpg')} className="leader-photo" alt="" style={{ objectFit: 'cover' }} />
                                    <div>
                                        <h4>CO-LEAD: {k.name}</h4>
                                        <div className="leader-contact">CONTACT: {k.role}</div>
                                    </div>
                                </div>
                            ))}
                            {activeTeam.members && activeTeam.members.map((m, idx) => (
                                <div key={idx} className="member-row" style={{ display: 'flex', alignItems: 'center' }}>
                                    {m.photo && (
                                        <img 
                                            src={m.photo} 
                                            alt={m.name} 
                                            style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', marginRight: '15px', border: '1px solid #ea580c' }} 
                                        />
                                    )}
                                    <div className="member-info">
                                        <span className="member-name">{m.name}</span><br />
                                        <span className="member-role">{m.role}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <footer className="people-footer">
                <p>Ambition comes with a price attached. Of course, that price comes too high if you die for nothing. The reward for ambition too great... is self-destruction!</p>
            </footer>
        </div>
    );
};

export default PeoplePage;
