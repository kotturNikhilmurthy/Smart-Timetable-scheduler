// Clean up duplicate sections from Firestore
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc, writeBatch } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDBUjBXWnLArSfeoAfQVhE912mDZFoCe-Q",
  authDomain: "smart-timetable-schedular.firebaseapp.com",
  projectId: "smart-timetable-schedular",
  storageBucket: "smart-timetable-schedular.firebasestorage.app",
  messagingSenderId: "135908484968",
  appId: "1:135908484968:web:ea34ce4d56c46b0c7b6c7a",
  measurementId: "G-L5LMKFJQQ3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function cleanupDuplicateSections() {
  const userEmail = 'roopasri061216@gmail.com';
  console.log('🧹 Starting cleanup of duplicate sections for:', userEmail);

  try {
    // Get all sections
    const sectionsSnapshot = await getDocs(collection(db, 'users', userEmail, 'sections'));
    const allSections = [];
    sectionsSnapshot.forEach((doc) => {
      allSections.push({ id: doc.id, ...doc.data() });
    });

    console.log(`📊 Found ${allSections.length} total sections`);

    // Group sections by unique key (name + department + semester)
    const sectionGroups = new Map();
    allSections.forEach(section => {
      const uniqueKey = `${section.name}-${section.department}-${section.semester}`;
      if (!sectionGroups.has(uniqueKey)) {
        sectionGroups.set(uniqueKey, []);
      }
      sectionGroups.get(uniqueKey).push(section);
    });

    console.log(`🔍 Found ${sectionGroups.size} unique sections`);

    // Identify duplicates
    const duplicatesToDelete = [];
    const uniqueSections = [];

    sectionGroups.forEach((sections, uniqueKey) => {
      if (sections.length > 1) {
        // Keep the first one, mark others for deletion
        uniqueSections.push(sections[0]);
        duplicatesToDelete.push(...sections.slice(1));
        console.log(`🔄 Found ${sections.length - 1} duplicates for: ${uniqueKey}`);
      } else {
        uniqueSections.push(sections[0]);
      }
    });

    console.log(`\n📈 Summary:`);
    console.log(`✅ Unique sections to keep: ${uniqueSections.length}`);
    console.log(`❌ Duplicate sections to delete: ${duplicatesToDelete.length}`);

    if (duplicatesToDelete.length > 0) {
      // Delete duplicates in batches
      const batchSize = 500; // Firestore batch limit
      for (let i = 0; i < duplicatesToDelete.length; i += batchSize) {
        const batch = writeBatch(db);
        const batchItems = duplicatesToDelete.slice(i, i + batchSize);
        
        batchItems.forEach(section => {
          const docRef = doc(db, 'users', userEmail, 'sections', section.id);
          batch.delete(docRef);
        });

        await batch.commit();
        console.log(`🗑️ Deleted batch ${Math.floor(i/batchSize) + 1}: ${batchItems.length} sections`);
      }

      console.log(`\n✅ Cleanup completed!`);
      console.log(`🎯 Deleted ${duplicatesToDelete.length} duplicate sections`);
      console.log(`📚 Kept ${uniqueSections.length} unique sections`);
      
      // Show breakdown by department
      const departmentBreakdown = {};
      uniqueSections.forEach(section => {
        if (!departmentBreakdown[section.department]) {
          departmentBreakdown[section.department] = 0;
        }
        departmentBreakdown[section.department]++;
      });

      console.log(`\n📊 Final section count by department:`);
      Object.entries(departmentBreakdown).forEach(([dept, count]) => {
        console.log(`   ${dept}: ${count} sections`);
      });

    } else {
      console.log(`\n✅ No duplicates found! Database is clean.`);
    }

  } catch (error) {
    console.error('❌ Error during cleanup:', error);
  }

  process.exit(0);
}

cleanupDuplicateSections();