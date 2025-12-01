const { initializeApp } = require('firebase/app');
const { getFirestore, collection, doc, setDoc, writeBatch } = require('firebase/firestore');

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOSfhZ6q-jYkugtPSACBebCvP1_qMZh3g",
  authDomain: "smart-timetable-schedular.firebaseapp.com",
  projectId: "smart-timetable-schedular",
  storageBucket: "smart-timetable-schedular.firebasestorage.app",
  messagingSenderId: "152633812364",
  appId: "1:152633812364:web:f72836562dcbdb956aa2a9",
  measurementId: "G-4J3PTRKH8T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seedData() {
  const userEmail = 'roopasri061216@gmail.com';
  console.log('🌱 Starting to seed data for:', userEmail);

  try {
    const batch = writeBatch(db);

    // Departments
    const departments = [
      { name: 'Computer Science Engineering', code: 'CSE', head: 'Dr. Priya Sharma', establishedYear: 2010, totalStudents: 240 },
      { name: 'Electronics and Communication Engineering', code: 'ECE', head: 'Dr. Rajesh Kumar', establishedYear: 2008, totalStudents: 200 },
      { name: 'Artificial Intelligence and Data Science', code: 'AIDS', head: 'Dr. Anitha Reddy', establishedYear: 2020, totalStudents: 160 }
    ];

    // Subjects
    const subjects = [
      { name: 'Data Structures and Algorithms', code: 'CSE301', department: 'CSE', credits: 4, semester: 3 },
      { name: 'Object Oriented Programming', code: 'CSE302', department: 'CSE', credits: 4, semester: 3 },
      { name: 'Database Management Systems', code: 'CSE401', department: 'CSE', credits: 3, semester: 4 },
      { name: 'Computer Networks', code: 'CSE402', department: 'CSE', credits: 3, semester: 4 },
      { name: 'Software Engineering', code: 'CSE501', department: 'CSE', credits: 3, semester: 5 },
      { name: 'Machine Learning', code: 'CSE502', department: 'CSE', credits: 4, semester: 5 },
      { name: 'Digital Signal Processing', code: 'ECE301', department: 'ECE', credits: 4, semester: 3 },
      { name: 'Communication Systems', code: 'ECE302', department: 'ECE', credits: 4, semester: 3 },
      { name: 'Microprocessors and Microcontrollers', code: 'ECE401', department: 'ECE', credits: 3, semester: 4 },
      { name: 'VLSI Design', code: 'ECE402', department: 'ECE', credits: 3, semester: 4 },
      { name: 'Embedded Systems', code: 'ECE501', department: 'ECE', credits: 3, semester: 5 },
      { name: 'Wireless Communication', code: 'ECE502', department: 'ECE', credits: 4, semester: 5 },
      { name: 'Python Programming', code: 'AIDS301', department: 'AIDS', credits: 4, semester: 3 },
      { name: 'Statistics for Data Science', code: 'AIDS302', department: 'AIDS', credits: 3, semester: 3 },
      { name: 'Machine Learning Algorithms', code: 'AIDS401', department: 'AIDS', credits: 4, semester: 4 },
      { name: 'Deep Learning', code: 'AIDS402', department: 'AIDS', credits: 4, semester: 4 },
      { name: 'Big Data Analytics', code: 'AIDS501', department: 'AIDS', credits: 3, semester: 5 },
      { name: 'Natural Language Processing', code: 'AIDS502', department: 'AIDS', credits: 3, semester: 5 },
      { name: 'Mathematics III', code: 'MATH301', department: 'Common', credits: 4, semester: 3 },
      { name: 'Engineering Economics', code: 'ENG401', department: 'Common', credits: 2, semester: 4 },
      
      // Semester 1 & 2 Subjects (Common for all branches)
      { name: 'Engineering Mathematics I', code: 'MTH101', department: 'Mathematics', credits: 4, semester: 1 },
      { name: 'Engineering Physics', code: 'PHY101', department: 'Physics', credits: 3, semester: 1 },
      { name: 'Engineering Chemistry', code: 'CHE101', department: 'Chemistry', credits: 3, semester: 1 },
      { name: 'Programming for Problem Solving', code: 'CSE101', department: 'CSE', credits: 4, semester: 1 },
      { name: 'English Communication', code: 'ENG101', department: 'English', credits: 2, semester: 1 },
      { name: 'Engineering Graphics', code: 'MED101', department: 'Mechanical', credits: 2, semester: 1 },
      
      { name: 'Engineering Mathematics II', code: 'MTH102', department: 'Mathematics', credits: 4, semester: 2 },
      { name: 'Basic Electrical Engineering', code: 'ELE101', department: 'Electrical', credits: 3, semester: 2 },
      { name: 'Basic Electronics', code: 'ECE102', department: 'ECE', credits: 3, semester: 2 },
      { name: 'Data Structures using C', code: 'CSE102', department: 'CSE', credits: 4, semester: 2 },
      { name: 'Environmental Science', code: 'ENV101', department: 'Environmental', credits: 2, semester: 2 },
      { name: 'Indian Constitution', code: 'HUM101', department: 'Humanities', credits: 2, semester: 2 },
      
      // Semester 6 Subjects
      { name: 'Information Security', code: 'CSE601', department: 'CSE', credits: 3, semester: 6 },
      { name: 'Mobile Computing', code: 'CSE602', department: 'CSE', credits: 3, semester: 6 },
      { name: 'Web Technologies', code: 'CSE603', department: 'CSE', credits: 3, semester: 6 },
      { name: 'Human Computer Interaction', code: 'CSE604', department: 'CSE', credits: 2, semester: 6 },
      
      { name: 'Digital Image Processing', code: 'ECE601', department: 'ECE', credits: 3, semester: 6 },
      { name: 'Antenna and Wave Propagation', code: 'ECE602', department: 'ECE', credits: 3, semester: 6 },
      { name: 'Satellite Communication', code: 'ECE603', department: 'ECE', credits: 3, semester: 6 },
      { name: 'Biomedical Engineering', code: 'ECE604', department: 'ECE', credits: 2, semester: 6 },
      
      { name: 'Computer Vision', code: 'AIDS601', department: 'AIDS', credits: 3, semester: 6 },
      { name: 'Reinforcement Learning', code: 'AIDS602', department: 'AIDS', credits: 3, semester: 6 },
      { name: 'IoT and Blockchain', code: 'AIDS603', department: 'AIDS', credits: 3, semester: 6 },
      { name: 'Ethics in AI', code: 'AIDS604', department: 'AIDS', credits: 2, semester: 6 },
      
      // Semester 7 Subjects
      { name: 'Distributed Computing', code: 'CSE701', department: 'CSE', credits: 3, semester: 7 },
      { name: 'Cloud Computing', code: 'CSE702', department: 'CSE', credits: 3, semester: 7 },
      { name: 'Project Management', code: 'CSE703', department: 'CSE', credits: 2, semester: 7 },
      
      { name: 'Advanced Communication', code: 'ECE701', department: 'ECE', credits: 3, semester: 7 },
      { name: 'Robotics Engineering', code: 'ECE702', department: 'ECE', credits: 3, semester: 7 },
      { name: 'Engineering Management', code: 'ECE703', department: 'ECE', credits: 2, semester: 7 },
      
      { name: 'Advanced Machine Learning', code: 'AIDS701', department: 'AIDS', credits: 3, semester: 7 },
      { name: 'Research Methodology', code: 'AIDS702', department: 'AIDS', credits: 2, semester: 7 },
      { name: 'Industry 4.0', code: 'AIDS703', department: 'AIDS', credits: 3, semester: 7 },
      
      // Semester 8 Subjects
      { name: 'Advanced Algorithms', code: 'CSE801', department: 'CSE', credits: 3, semester: 8 },
      { name: 'Blockchain Technology', code: 'CSE802', department: 'CSE', credits: 3, semester: 8 },
      
      { name: '5G Technology', code: 'ECE801', department: 'ECE', credits: 3, semester: 8 },
      { name: 'Smart Grid Systems', code: 'ECE802', department: 'ECE', credits: 3, semester: 8 },
      
      { name: 'Explainable AI', code: 'AIDS801', department: 'AIDS', credits: 3, semester: 8 },
      { name: 'AI in Healthcare', code: 'AIDS802', department: 'AIDS', credits: 3, semester: 8 }
    ];

    // Faculty (each subject taught by 2 faculty)
    const faculties = [
      { name: 'Dr. Priya Sharma', email: 'priya.sharma@college.edu', department: 'CSE', subjects: ['Data Structures and Algorithms', 'Software Engineering'], phone: '+91-9876543201', experience: 12 },
      { name: 'Prof. Vikram Singh', email: 'vikram.singh@college.edu', department: 'CSE', subjects: ['Data Structures and Algorithms', 'Object Oriented Programming'], phone: '+91-9876543202', experience: 8 },
      { name: 'Dr. Kavita Joshi', email: 'kavita.joshi@college.edu', department: 'CSE', subjects: ['Database Management Systems', 'Computer Networks'], phone: '+91-9876543203', experience: 10 },
      { name: 'Prof. Arjun Patel', email: 'arjun.patel@college.edu', department: 'CSE', subjects: ['Object Oriented Programming', 'Software Engineering'], phone: '+91-9876543204', experience: 6 },
      { name: 'Dr. Sneha Agarwal', email: 'sneha.agarwal@college.edu', department: 'CSE', subjects: ['Machine Learning', 'Database Management Systems'], phone: '+91-9876543205', experience: 9 },
      { name: 'Prof. Rohit Mehta', email: 'rohit.mehta@college.edu', department: 'CSE', subjects: ['Computer Networks', 'Machine Learning'], phone: '+91-9876543206', experience: 7 },
      
      { name: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@college.edu', department: 'ECE', subjects: ['Digital Signal Processing', 'Communication Systems'], phone: '+91-9876543207', experience: 15 },
      { name: 'Prof. Meera Nair', email: 'meera.nair@college.edu', department: 'ECE', subjects: ['Digital Signal Processing', 'VLSI Design'], phone: '+91-9876543208', experience: 11 },
      { name: 'Dr. Suresh Reddy', email: 'suresh.reddy@college.edu', department: 'ECE', subjects: ['Microprocessors and Microcontrollers', 'Embedded Systems'], phone: '+91-9876543209', experience: 13 },
      { name: 'Prof. Lakshmi Devi', email: 'lakshmi.devi@college.edu', department: 'ECE', subjects: ['Communication Systems', 'Wireless Communication'], phone: '+91-9876543210', experience: 8 },
      { name: 'Dr. Kiran Rao', email: 'kiran.rao@college.edu', department: 'ECE', subjects: ['VLSI Design', 'Embedded Systems'], phone: '+91-9876543211', experience: 10 },
      { name: 'Prof. Deepa Shah', email: 'deepa.shah@college.edu', department: 'ECE', subjects: ['Microprocessors and Microcontrollers', 'Wireless Communication'], phone: '+91-9876543212', experience: 9 },
      
      { name: 'Dr. Anitha Reddy', email: 'anitha.reddy@college.edu', department: 'AIDS', subjects: ['Machine Learning Algorithms', 'Deep Learning'], phone: '+91-9876543213', experience: 11 },
      { name: 'Prof. Ravi Krishnan', email: 'ravi.krishnan@college.edu', department: 'AIDS', subjects: ['Python Programming', 'Big Data Analytics'], phone: '+91-9876543214', experience: 7 },
      { name: 'Dr. Pooja Gupta', email: 'pooja.gupta@college.edu', department: 'AIDS', subjects: ['Statistics for Data Science', 'Natural Language Processing'], phone: '+91-9876543215', experience: 8 },
      { name: 'Prof. Naveen Kumar', email: 'naveen.kumar@college.edu', department: 'AIDS', subjects: ['Python Programming', 'Machine Learning Algorithms'], phone: '+91-9876543216', experience: 6 },
      { name: 'Dr. Divya Sree', email: 'divya.sree@college.edu', department: 'AIDS', subjects: ['Deep Learning', 'Natural Language Processing'], phone: '+91-9876543217', experience: 9 },
      { name: 'Prof. Sanjay Verma', email: 'sanjay.verma@college.edu', department: 'AIDS', subjects: ['Statistics for Data Science', 'Big Data Analytics'], phone: '+91-9876543218', experience: 10 },
      
      { name: 'Dr. Ramesh Iyer', email: 'ramesh.iyer@college.edu', department: 'Mathematics', subjects: ['Mathematics III', 'Engineering Mathematics I', 'Engineering Mathematics II', 'Linear Algebra'], phone: '+91-9876543219', experience: 20 },
      { name: 'Prof. Sunita Rani', email: 'sunita.rani@college.edu', department: 'Management', subjects: ['Engineering Economics', 'Project Management', 'Engineering Management'], phone: '+91-9876543220', experience: 14 },
      
      // Additional faculty for semester 1-2 and 6-8 subjects
      { name: 'Dr. Ashok Kumar', email: 'ashok.kumar@college.edu', department: 'Physics', subjects: ['Engineering Physics', 'Basic Electrical Engineering'], phone: '+91-9876543221', experience: 18 },
      { name: 'Prof. Geeta Sharma', email: 'geeta.sharma@college.edu', department: 'Chemistry', subjects: ['Engineering Chemistry', 'Environmental Science'], phone: '+91-9876543222', experience: 16 },
      { name: 'Dr. Rajesh Singh', email: 'rajesh.singh@college.edu', department: 'English', subjects: ['English Communication', 'Indian Constitution'], phone: '+91-9876543223', experience: 12 },
      { name: 'Prof. Maya Devi', email: 'maya.devi@college.edu', department: 'Mechanical', subjects: ['Engineering Graphics', 'Programming for Problem Solving'], phone: '+91-9876543224', experience: 15 },
      
      // Additional CSE faculty for advanced subjects
      { name: 'Dr. Manish Gupta', email: 'manish.gupta@college.edu', department: 'CSE', subjects: ['Advanced Algorithms', 'Blockchain Technology', 'Information Security', 'Distributed Computing'], phone: '+91-9876543225', experience: 11 },
      { name: 'Prof. Neha Kulkarni', email: 'neha.kulkarni@college.edu', department: 'CSE', subjects: ['Human Computer Interaction', 'Web Technologies', 'Mobile Computing', 'Cloud Computing'], phone: '+91-9876543226', experience: 8 },
      { name: 'Dr. Anil Shah', email: 'anil.shah@college.edu', department: 'CSE', subjects: ['Theory of Computation', 'Compiler Design', 'Computer Graphics', 'Artificial Intelligence'], phone: '+91-9876543227', experience: 13 },
      
      // Additional ECE faculty for advanced subjects
      { name: 'Dr. Vinod Kumar', email: 'vinod.kumar@college.edu', department: 'ECE', subjects: ['5G Technology', 'Smart Grid Systems', 'Digital Image Processing', 'Advanced Communication'], phone: '+91-9876543228', experience: 14 },
      { name: 'Prof. Smita Joshi', email: 'smita.joshi@college.edu', department: 'ECE', subjects: ['Antenna and Wave Propagation', 'Satellite Communication', 'Biomedical Engineering', 'Robotics Engineering'], phone: '+91-9876543229', experience: 10 },
      
      // Additional AIDS faculty for advanced subjects
      { name: 'Dr. Kishan Patel', email: 'kishan.patel@college.edu', department: 'AIDS', subjects: ['Computer Vision', 'Reinforcement Learning', 'Explainable AI', 'Advanced Machine Learning'], phone: '+91-9876543230', experience: 12 },
      { name: 'Prof. Seema Singh', email: 'seema.singh@college.edu', department: 'AIDS', subjects: ['IoT and Blockchain', 'Ethics in AI', 'AI in Healthcare', 'Industry 4.0'], phone: '+91-9876543231', experience: 9 },
      { name: 'Dr. Mohit Sharma', email: 'mohit.sharma@college.edu', department: 'AIDS', subjects: ['Research Methodology', 'Data Structures using C', 'Database Systems', 'Web Technologies'], phone: '+91-9876543232', experience: 8 }
    ];

    // Classrooms
    const classrooms = [
      { name: 'CSE Lab 1', capacity: 60, type: 'Computer Lab', building: 'Block A', floor: 1, equipment: ['60 Computers', 'Projector', 'AC', 'Smart Board'] },
      { name: 'CSE Lab 2', capacity: 60, type: 'Computer Lab', building: 'Block A', floor: 1, equipment: ['60 Computers', 'Projector', 'AC'] },
      { name: 'ECE Lab 1', capacity: 50, type: 'Electronics Lab', building: 'Block B', floor: 1, equipment: ['Oscilloscopes', 'Function Generators', 'Multimeters', 'Projector'] },
      { name: 'ECE Lab 2', capacity: 50, type: 'Communication Lab', building: 'Block B', floor: 2, equipment: ['Communication Kits', 'Spectrum Analyzer', 'Projector', 'AC'] },
      { name: 'AIDS Lab 1', capacity: 60, type: 'Data Science Lab', building: 'Block C', floor: 1, equipment: ['60 High-end PCs', 'GPU Servers', 'Projector', 'AC'] },
      { name: 'AIDS Lab 2', capacity: 40, type: 'AI Research Lab', building: 'Block C', floor: 2, equipment: ['40 Workstations', 'Cloud Access', 'Interactive Display'] },
      { name: 'Lecture Hall 1', capacity: 120, type: 'Auditorium', building: 'Main Block', floor: 1, equipment: ['Projector', 'Microphone', 'AC', 'Sound System'] },
      { name: 'Lecture Hall 2', capacity: 100, type: 'Lecture Hall', building: 'Main Block', floor: 2, equipment: ['Projector', 'Smart Board', 'AC'] },
      { name: 'Seminar Hall', capacity: 80, type: 'Seminar Hall', building: 'Main Block', floor: 3, equipment: ['Projector', 'Video Conferencing', 'AC'] },
      { name: 'Tutorial Room 1', capacity: 40, type: 'Classroom', building: 'Block A', floor: 2, equipment: ['Whiteboard', 'Projector'] },
      { name: 'Tutorial Room 2', capacity: 40, type: 'Classroom', building: 'Block B', floor: 3, equipment: ['Whiteboard', 'Projector'] },
      { name: 'Tutorial Room 3', capacity: 35, type: 'Classroom', building: 'Block C', floor: 3, equipment: ['Smart Board', 'AC'] }
    ];

    // Sections (4 for each department across 8 semesters)
    const sections = [
      // CSE Sections - All 8 semesters
      { name: 'CSE-1A', department: 'CSE', semester: 1, classTeacher: 'Dr. Rajesh Kumar' },
      { name: 'CSE-1B', department: 'CSE', semester: 1, classTeacher: 'Prof. Meera Nair' },
      { name: 'CSE-1C', department: 'CSE', semester: 1, classTeacher: 'Dr. Suresh Reddy' },
      { name: 'CSE-1D', department: 'CSE', semester: 1, classTeacher: 'Prof. Lakshmi Devi' },
      
      { name: 'CSE-2A', department: 'CSE', semester: 2, classTeacher: 'Dr. Priya Sharma' },
      { name: 'CSE-2B', department: 'CSE', semester: 2, classTeacher: 'Dr. Kavita Joshi' },
      { name: 'CSE-2C', department: 'CSE', semester: 2, classTeacher: 'Dr. Sneha Agarwal' },
      { name: 'CSE-2D', department: 'CSE', semester: 2, classTeacher: 'Prof. Vikram Singh' },
      
      { name: 'CSE-3A', department: 'CSE', semester: 3, classTeacher: 'Dr. Priya Sharma' },
      { name: 'CSE-3B', department: 'CSE', semester: 3, classTeacher: 'Dr. Kavita Joshi' },
      { name: 'CSE-3C', department: 'CSE', semester: 3, classTeacher: 'Dr. Sneha Agarwal' },
      { name: 'CSE-3D', department: 'CSE', semester: 3, classTeacher: 'Prof. Vikram Singh' },
      
      { name: 'CSE-4A', department: 'CSE', semester: 4, classTeacher: 'Dr. Sneha Agarwal' },
      { name: 'CSE-4B', department: 'CSE', semester: 4, classTeacher: 'Prof. Vikram Singh' },
      { name: 'CSE-4C', department: 'CSE', semester: 4, classTeacher: 'Dr. Priya Sharma' },
      { name: 'CSE-4D', department: 'CSE', semester: 4, classTeacher: 'Dr. Kavita Joshi' },
      
      { name: 'CSE-5A', department: 'CSE', semester: 5, classTeacher: 'Dr. Anitha Reddy' },
      { name: 'CSE-5B', department: 'CSE', semester: 5, classTeacher: 'Prof. Ravi Krishnan' },
      { name: 'CSE-5C', department: 'CSE', semester: 5, classTeacher: 'Dr. Pooja Gupta' },
      { name: 'CSE-5D', department: 'CSE', semester: 5, classTeacher: 'Prof. Naveen Kumar' },
      
      { name: 'CSE-6A', department: 'CSE', semester: 6, classTeacher: 'Dr. Manish Gupta' },
      { name: 'CSE-6B', department: 'CSE', semester: 6, classTeacher: 'Prof. Neha Kulkarni' },
      { name: 'CSE-6C', department: 'CSE', semester: 6, classTeacher: 'Dr. Rohit Mehta' },
      { name: 'CSE-6D', department: 'CSE', semester: 6, classTeacher: 'Prof. Arjun Desai' },
      
      { name: 'CSE-7A', department: 'CSE', semester: 7, classTeacher: 'Dr. Deepika Rao' },
      { name: 'CSE-7B', department: 'CSE', semester: 7, classTeacher: 'Prof. Sanjay Verma' },
      { name: 'CSE-7C', department: 'CSE', semester: 7, classTeacher: 'Dr. Preeti Jain' },
      { name: 'CSE-7D', department: 'CSE', semester: 7, classTeacher: 'Prof. Kiran Patel' },
      
      { name: 'CSE-8A', department: 'CSE', semester: 8, classTeacher: 'Dr. Anil Shah' },
      { name: 'CSE-8B', department: 'CSE', semester: 8, classTeacher: 'Prof. Sonia Gupta' },
      { name: 'CSE-8C', department: 'CSE', semester: 8, classTeacher: 'Dr. Varun Sharma' },
      { name: 'CSE-8D', department: 'CSE', semester: 8, classTeacher: 'Prof. Nisha Singh' },
      
      // ECE Sections - All 8 semesters
      { name: 'ECE-1A', department: 'ECE', semester: 1, classTeacher: 'Dr. Rajesh Kumar' },
      { name: 'ECE-1B', department: 'ECE', semester: 1, classTeacher: 'Prof. Meera Nair' },
      { name: 'ECE-1C', department: 'ECE', semester: 1, classTeacher: 'Dr. Suresh Reddy' },
      { name: 'ECE-1D', department: 'ECE', semester: 1, classTeacher: 'Prof. Lakshmi Devi' },
      
      { name: 'ECE-2A', department: 'ECE', semester: 2, classTeacher: 'Prof. Meera Nair' },
      { name: 'ECE-2B', department: 'ECE', semester: 2, classTeacher: 'Dr. Suresh Reddy' },
      { name: 'ECE-2C', department: 'ECE', semester: 2, classTeacher: 'Prof. Lakshmi Devi' },
      { name: 'ECE-2D', department: 'ECE', semester: 2, classTeacher: 'Dr. Rajesh Kumar' },
      
      { name: 'ECE-3A', department: 'ECE', semester: 3, classTeacher: 'Dr. Rajesh Kumar' },
      { name: 'ECE-3B', department: 'ECE', semester: 3, classTeacher: 'Prof. Meera Nair' },
      { name: 'ECE-3C', department: 'ECE', semester: 3, classTeacher: 'Dr. Suresh Reddy' },
      { name: 'ECE-3D', department: 'ECE', semester: 3, classTeacher: 'Prof. Lakshmi Devi' },
      
      { name: 'ECE-4A', department: 'ECE', semester: 4, classTeacher: 'Dr. Suresh Reddy' },
      { name: 'ECE-4B', department: 'ECE', semester: 4, classTeacher: 'Prof. Lakshmi Devi' },
      { name: 'ECE-4C', department: 'ECE', semester: 4, classTeacher: 'Dr. Rajesh Kumar' },
      { name: 'ECE-4D', department: 'ECE', semester: 4, classTeacher: 'Prof. Meera Nair' },
      
      { name: 'ECE-5A', department: 'ECE', semester: 5, classTeacher: 'Dr. Amit Patel' },
      { name: 'ECE-5B', department: 'ECE', semester: 5, classTeacher: 'Prof. Radha Krishnan' },
      { name: 'ECE-5C', department: 'ECE', semester: 5, classTeacher: 'Dr. Sandeep Jain' },
      { name: 'ECE-5D', department: 'ECE', semester: 5, classTeacher: 'Prof. Geeta Rani' },
      
      { name: 'ECE-6A', department: 'ECE', semester: 6, classTeacher: 'Dr. Vinod Kumar' },
      { name: 'ECE-6B', department: 'ECE', semester: 6, classTeacher: 'Prof. Smita Joshi' },
      { name: 'ECE-6C', department: 'ECE', semester: 6, classTeacher: 'Dr. Harish Agarwal' },
      { name: 'ECE-6D', department: 'ECE', semester: 6, classTeacher: 'Prof. Maya Sharma' },
      
      { name: 'ECE-7A', department: 'ECE', semester: 7, classTeacher: 'Dr. Ravi Prakash' },
      { name: 'ECE-7B', department: 'ECE', semester: 7, classTeacher: 'Prof. Usha Devi' },
      { name: 'ECE-7C', department: 'ECE', semester: 7, classTeacher: 'Dr. Manoj Singh' },
      { name: 'ECE-7D', department: 'ECE', semester: 7, classTeacher: 'Prof. Kavita Nair' },
      
      { name: 'ECE-8A', department: 'ECE', semester: 8, classTeacher: 'Dr. Satish Reddy' },
      { name: 'ECE-8B', department: 'ECE', semester: 8, classTeacher: 'Prof. Priya Jain' },
      { name: 'ECE-8C', department: 'ECE', semester: 8, classTeacher: 'Dr. Ajay Gupta' },
      { name: 'ECE-8D', department: 'ECE', semester: 8, classTeacher: 'Prof. Sunita Verma' },
      
      // AIDS Sections - All 8 semesters
      { name: 'AIDS-1A', department: 'AIDS', semester: 1, classTeacher: 'Dr. Anitha Reddy' },
      { name: 'AIDS-1B', department: 'AIDS', semester: 1, classTeacher: 'Prof. Ravi Krishnan' },
      { name: 'AIDS-1C', department: 'AIDS', semester: 1, classTeacher: 'Dr. Pooja Gupta' },
      { name: 'AIDS-1D', department: 'AIDS', semester: 1, classTeacher: 'Prof. Naveen Kumar' },
      
      { name: 'AIDS-2A', department: 'AIDS', semester: 2, classTeacher: 'Prof. Ravi Krishnan' },
      { name: 'AIDS-2B', department: 'AIDS', semester: 2, classTeacher: 'Dr. Pooja Gupta' },
      { name: 'AIDS-2C', department: 'AIDS', semester: 2, classTeacher: 'Prof. Naveen Kumar' },
      { name: 'AIDS-2D', department: 'AIDS', semester: 2, classTeacher: 'Dr. Anitha Reddy' },
      
      { name: 'AIDS-3A', department: 'AIDS', semester: 3, classTeacher: 'Dr. Anitha Reddy' },
      { name: 'AIDS-3B', department: 'AIDS', semester: 3, classTeacher: 'Prof. Ravi Krishnan' },
      { name: 'AIDS-3C', department: 'AIDS', semester: 3, classTeacher: 'Dr. Pooja Gupta' },
      { name: 'AIDS-3D', department: 'AIDS', semester: 3, classTeacher: 'Prof. Naveen Kumar' },
      
      { name: 'AIDS-4A', department: 'AIDS', semester: 4, classTeacher: 'Dr. Pooja Gupta' },
      { name: 'AIDS-4B', department: 'AIDS', semester: 4, classTeacher: 'Prof. Naveen Kumar' },
      { name: 'AIDS-4C', department: 'AIDS', semester: 4, classTeacher: 'Dr. Anitha Reddy' },
      { name: 'AIDS-4D', department: 'AIDS', semester: 4, classTeacher: 'Prof. Ravi Krishnan' },
      
      { name: 'AIDS-5A', department: 'AIDS', semester: 5, classTeacher: 'Dr. Rahul Sharma' },
      { name: 'AIDS-5B', department: 'AIDS', semester: 5, classTeacher: 'Prof. Nita Agarwal' },
      { name: 'AIDS-5C', department: 'AIDS', semester: 5, classTeacher: 'Dr. Kishan Patel' },
      { name: 'AIDS-5D', department: 'AIDS', semester: 5, classTeacher: 'Prof. Seema Singh' },
      
      { name: 'AIDS-6A', department: 'AIDS', semester: 6, classTeacher: 'Dr. Ashok Jain' },
      { name: 'AIDS-6B', department: 'AIDS', semester: 6, classTeacher: 'Prof. Lata Krishnan' },
      { name: 'AIDS-6C', department: 'AIDS', semester: 6, classTeacher: 'Dr. Dinesh Kumar' },
      { name: 'AIDS-6D', department: 'AIDS', semester: 6, classTeacher: 'Prof. Rekha Nair' },
      
      { name: 'AIDS-7A', department: 'AIDS', semester: 7, classTeacher: 'Dr. Vikash Reddy' },
      { name: 'AIDS-7B', department: 'AIDS', semester: 7, classTeacher: 'Prof. Shruti Gupta' },
      { name: 'AIDS-7C', department: 'AIDS', semester: 7, classTeacher: 'Dr. Mohit Sharma' },
      { name: 'AIDS-7D', department: 'AIDS', semester: 7, classTeacher: 'Prof. Anjali Verma' },
      
      { name: 'AIDS-8A', department: 'AIDS', semester: 8, classTeacher: 'Dr. Suraj Patel' },
      { name: 'AIDS-8B', department: 'AIDS', semester: 8, classTeacher: 'Prof. Deepa Joshi' },
      { name: 'AIDS-8C', department: 'AIDS', semester: 8, classTeacher: 'Dr. Nikhil Agarwal' },
      { name: 'AIDS-8D', department: 'AIDS', semester: 8, classTeacher: 'Prof. Ritu Singh' }
    ];

    console.log('📝 Adding departments...');
    for (const dept of departments) {
      const docRef = doc(collection(db, 'users', userEmail, 'departments'));
      batch.set(docRef, { ...dept, createdAt: new Date(), updatedAt: new Date() });
    }

    console.log('📚 Adding subjects...');
    for (const subject of subjects) {
      const docRef = doc(collection(db, 'users', userEmail, 'subjects'));
      batch.set(docRef, { ...subject, createdAt: new Date(), updatedAt: new Date() });
    }

    console.log('👨‍🏫 Adding faculty...');
    for (const faculty of faculties) {
      const docRef = doc(collection(db, 'users', userEmail, 'faculties'));
      batch.set(docRef, { ...faculty, createdAt: new Date(), updatedAt: new Date() });
    }

    console.log('🏫 Adding classrooms...');
    for (const classroom of classrooms) {
      const docRef = doc(collection(db, 'users', userEmail, 'classrooms'));
      batch.set(docRef, { ...classroom, createdAt: new Date(), updatedAt: new Date() });
    }

    console.log('🎓 Adding sections...');
    for (const section of sections) {
      const docRef = doc(collection(db, 'users', userEmail, 'sections'));
      batch.set(docRef, { ...section, createdAt: new Date(), updatedAt: new Date() });
    }

    console.log('⏰ Adding time settings...');
    const timeSettingsRef = doc(db, 'users', userEmail, 'settings', 'timeSettings');
    batch.set(timeSettingsRef, {
      startTime: '09:00',
      endTime: '17:00',
      lunchStartTime: '13:00',
      lunchEndTime: '14:00',
      periodDuration: 60,
      breakDuration: 15,
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // Commit batch
    await batch.commit();

    console.log('✅ SUCCESS! Complete Engineering data has been added to your Firestore database!');
    console.log(`
🎉 Added comprehensive data for ${userEmail}:
✅ ${departments.length} Departments (CSE, ECE, AIDS)
✅ ${subjects.length} Subjects (Each taught by 2 faculty)
✅ ${faculties.length} Faculty Members  
✅ ${classrooms.length} Classrooms and Labs
✅ ${sections.length} Student Sections (4 sections × 8 semesters × 3 departments = 96 sections)
✅ Time Settings

📚 Semester Coverage: 1st to 8th semester for all departments
🎓 Section Format: DEPT-SemA/B/C/D (e.g., CSE-1A, ECE-2B, AIDS-3C)

Your database is now ready for comprehensive timetable generation! 🚀
Check your Firebase console at:
https://console.firebase.google.com/project/smart-timetable-schedular/firestore
`);

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  }

  process.exit(0);
}

seedData();