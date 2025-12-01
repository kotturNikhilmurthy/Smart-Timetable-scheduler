// Cleanup duplicate faculty entries from Firestore
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, deleteDoc, doc, writeBatch } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: "AIzaSyDBUjBXWnLArSfeoAfQVhE912mDZFoCe-Q",
  authDomain: "smart-timetable-scheduler.firebaseapp.com",
  projectId: "smart-timetable-scheduler",
  storageBucket: "smart-timetable-scheduler.firebasestorage.app",
  messagingSenderId: "1019736449972",
  appId: "1:1019736449972:web:e87f3a4ba18b9b87b89622"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function cleanupDuplicateFaculty() {
  try {
    console.log('🔍 Starting faculty duplicate cleanup...');
    
    // Get all users
    const usersSnapshot = await getDocs(collection(db, 'users'));
    let totalDeleted = 0;
    let totalProcessed = 0;
    
    for (const userDoc of usersSnapshot.docs) {
      const userEmail = userDoc.id;
      console.log(`\n👤 Processing user: ${userEmail}`);
      
      // Get all faculty for this user
      const facultySnapshot = await getDocs(collection(db, 'users', userEmail, 'faculties'));
      const facultyList = [];
      
      facultySnapshot.docs.forEach(doc => {
        facultyList.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      console.log(`📊 Found ${facultyList.length} faculty entries`);
      totalProcessed += facultyList.length;
      
      // Group faculty by unique key (name + email)
      const facultyMap = new Map();
      const duplicatesMap = new Map();
      
      facultyList.forEach(faculty => {
        const key = `${faculty.name?.toLowerCase().trim()}-${faculty.email?.toLowerCase().trim()}`;
        
        if (facultyMap.has(key)) {
          // This is a duplicate
          if (!duplicatesMap.has(key)) {
            duplicatesMap.set(key, []);
          }
          duplicatesMap.get(key).push(faculty);
        } else {
          // This is the first occurrence (keep this one)
          facultyMap.set(key, faculty);
        }
      });
      
      // Delete duplicates
      if (duplicatesMap.size > 0) {
        const batch = writeBatch(db);
        let userDeleted = 0;
        
        duplicatesMap.forEach((duplicates, key) => {
          console.log(`🔍 Found ${duplicates.length} duplicates for: ${key}`);
          
          duplicates.forEach(duplicate => {
            batch.delete(doc(db, 'users', userEmail, 'faculties', duplicate.id));
            userDeleted++;
            totalDeleted++;
          });
        });
        
        await batch.commit();
        console.log(`✅ Deleted ${userDeleted} duplicate faculty entries for ${userEmail}`);
      } else {
        console.log(`✨ No duplicates found for ${userEmail}`);
      }
      
      console.log(`📚 Kept ${facultyMap.size} unique faculty entries`);
    }
    
    console.log('\n🎉 Faculty cleanup completed!');
    console.log(`📊 Total faculty processed: ${totalProcessed}`);
    console.log(`🗑️ Total duplicates deleted: ${totalDeleted}`);
    console.log(`📚 Final unique faculty count: ${totalProcessed - totalDeleted}`);
    
  } catch (error) {
    console.error('❌ Error cleaning up faculty:', error);
  }
}

// Run the cleanup
cleanupDuplicateFaculty();