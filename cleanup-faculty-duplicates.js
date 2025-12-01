const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, deleteDoc, doc } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: 'AIzaSyDBUjBXWnLArSfeoAfQVhE912mDZFoCe-Q',
  authDomain: 'smart-timetable-scheduler-66.firebaseapp.com',
  projectId: 'smart-timetable-scheduler-66',
  storageBucket: 'smart-timetable-scheduler-66.firebasestorage.app',
  messagingSenderId: '590635635662',
  appId: '1:590635635662:web:3c7d1c1c0c0c0c0c0c0c0c'
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function removeDuplicateFaculties() {
  try {
    const userEmail = 'roopareddy0987@gmail.com';
    
    const facultiesSnapshot = await getDocs(collection(db, 'users', userEmail, 'faculties'));
    const facultiesData = [];
    
    facultiesSnapshot.forEach(doc => {
      facultiesData.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    console.log('📊 Found', facultiesData.length, 'total faculty records');
    
    // Create a map to track unique faculties based on name + email + department
    const uniqueFaculties = new Map();
    const duplicatesToDelete = [];
    
    facultiesData.forEach(faculty => {
      const uniqueKey = `${faculty.name}|${faculty.email}|${faculty.department}`.toLowerCase();
      
      if (uniqueFaculties.has(uniqueKey)) {
        // This is a duplicate - mark for deletion
        duplicatesToDelete.push(faculty.id);
        console.log('🔍 Duplicate found:', faculty.name, '-', faculty.email);
      } else {
        // This is unique - keep it
        uniqueFaculties.set(uniqueKey, faculty);
      }
    });
    
    console.log('🎯 Found', uniqueFaculties.size, 'unique faculty members');
    console.log('🗑️ Found', duplicatesToDelete.length, 'duplicates to delete');
    
    // Delete duplicates
    for (const facultyId of duplicatesToDelete) {
      await deleteDoc(doc(db, 'users', userEmail, 'faculties', facultyId));
      console.log('✅ Deleted duplicate faculty:', facultyId);
    }
    
    console.log('🎉 Faculty cleanup completed!');
    console.log('📈 Final faculty count:', uniqueFaculties.size);
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

removeDuplicateFaculties();