// Run once: node seedDatabase.mjs  (from Study-Hub directory)
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBaB7icgJpK3ZLbD6uGEtznoNTwjiBXH28',
  authDomain: 'seekho-e5066.firebaseapp.com',
  projectId: 'seekho-e5066',
  storageBucket: 'seekho-e5066.appspot.storage.app',
  messagingSenderId: '899144781405',
  appId: '1:899144781405:web:87c36ad73a220b6d7907b4',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const daysAgo = (n, hoursOffset = 0) =>
  Timestamp.fromDate(new Date(Date.now() - (n * 24 * 60 * 60 + hoursOffset * 3600) * 1000));

// ─── USERS ───────────────────────────────────────────────────────────────────
const STUDENTS = [
  // Girls (12)
  { Name: 'Fatima Malik',     Email: 'fatima.malik@seekho.edu.pk',     UserName: 'fatima_malik__',     Phone: '0312-4567890', Role: 'student' },
  { Name: 'Ayesha Khan',      Email: 'ayesha.khan@seekho.edu.pk',      UserName: 'ayesha_khan__',      Phone: '0311-3456789', Role: 'student' },
  { Name: 'Zainab Ahmed',     Email: 'zainab.ahmed@seekho.edu.pk',     UserName: 'zainab_ahmed__',     Phone: '0333-2345678', Role: 'student' },
  { Name: 'Maryam Hussain',   Email: 'maryam.hussain@seekho.edu.pk',   UserName: 'maryam_hussain__',   Phone: '0321-1234567', Role: 'student' },
  { Name: 'Khadija Siddiqui', Email: 'khadija.siddiqui@seekho.edu.pk', UserName: 'khadija_siddiqui__', Phone: '0345-9876543', Role: 'student' },
  { Name: 'Sara Nawaz',       Email: 'sara.nawaz@seekho.edu.pk',       UserName: 'sara_nawaz__',       Phone: '0300-8765432', Role: 'student' },
  { Name: 'Amna Raza',        Email: 'amna.raza@seekho.edu.pk',        UserName: 'amna_raza__',        Phone: '0323-7654321', Role: 'student' },
  { Name: 'Hira Baig',        Email: 'hira.baig@seekho.edu.pk',        UserName: 'hira_baig__',        Phone: '0335-6543210', Role: 'student' },
  { Name: 'Nadia Iqbal',      Email: 'nadia.iqbal@seekho.edu.pk',      UserName: 'nadia_iqbal__',      Phone: '0316-5432109', Role: 'student' },
  { Name: 'Rabia Tariq',      Email: 'rabia.tariq@seekho.edu.pk',      UserName: 'rabia_tariq__',      Phone: '0346-4321098', Role: 'student' },
  { Name: 'Sana Chaudhry',    Email: 'sana.chaudhry@seekho.edu.pk',    UserName: 'sana_chaudhry__',    Phone: '0301-3210987', Role: 'student' },
  { Name: 'Iqra Jamil',       Email: 'iqra.jamil@seekho.edu.pk',       UserName: 'iqra_jamil__',       Phone: '0322-2109876', Role: 'student' },
  // Boys (8)
  { Name: 'Ahmed Raza',       Email: 'ahmed.raza@seekho.edu.pk',       UserName: 'ahmed_raza__',       Phone: '0313-1098765', Role: 'student' },
  { Name: 'Muhammad Ali',     Email: 'muhammad.ali@seekho.edu.pk',     UserName: 'muhammad_ali__',     Phone: '0336-0987654', Role: 'student' },
  { Name: 'Usman Ghani',      Email: 'usman.ghani@seekho.edu.pk',      UserName: 'usman_ghani__',      Phone: '0347-9876543', Role: 'student' },
  { Name: 'Hassan Mirza',     Email: 'hassan.mirza@seekho.edu.pk',     UserName: 'hassan_mirza__',     Phone: '0302-8765432', Role: 'student' },
  { Name: 'Bilal Sheikh',     Email: 'bilal.sheikh@seekho.edu.pk',     UserName: 'bilal_sheikh__',     Phone: '0324-7654321', Role: 'student' },
  { Name: 'Hamza Abbasi',     Email: 'hamza.abbasi@seekho.edu.pk',     UserName: 'hamza_abbasi__',     Phone: '0337-6543210', Role: 'student' },
  { Name: 'Imran Butt',       Email: 'imran.butt@seekho.edu.pk',       UserName: 'imran_butt__',       Phone: '0348-5432109', Role: 'student' },
  { Name: 'Farhan Qureshi',   Email: 'farhan.qureshi@seekho.edu.pk',   UserName: 'farhan_qureshi__',   Phone: '0303-4321098', Role: 'student' },
];

const TEACHERS = [
  { Name: 'Dr. Asim Riaz',     Email: 'asim.riaz@seekho.edu.pk',     UserName: 'asim_riaz__',     Phone: '0314-1234567', Role: 'teacher' },
  { Name: 'Ms. Noor Fatima',   Email: 'noor.fatima@seekho.edu.pk',   UserName: 'noor_fatima__',   Phone: '0338-2345678', Role: 'teacher' },
  { Name: 'Mr. Tariq Mehmood', Email: 'tariq.mehmood@seekho.edu.pk', UserName: 'tariq_mehmood__', Phone: '0349-3456789', Role: 'teacher' },
  { Name: 'Dr. Saima Akhtar',  Email: 'saima.akhtar@seekho.edu.pk',  UserName: 'saima_akhtar__',  Phone: '0304-4567890', Role: 'teacher' },
  { Name: 'Mr. Kamran Yousaf', Email: 'kamran.yousaf@seekho.edu.pk', UserName: 'kamran_yousaf__', Phone: '0325-5678901', Role: 'teacher' },
];

// ─── QUIZ SCORES ──────────────────────────────────────────────────────────────
const SUBJECTS = ['Biology', 'Chemistry', 'Physics', 'Mathematics', 'English', 'Computer Science', 'Urdu', 'Pakistan Studies'];

// Pre-set scores so data is realistic and consistent
const STUDENT_QUIZ_PLANS = [
  { email: 'fatima.malik@seekho.edu.pk',     name: 'Fatima Malik',     quizzes: [[18,20,'Biology',2],[16,20,'Mathematics',5],[19,20,'English',9],[17,20,'Chemistry',14],[15,20,'Physics',20]] },
  { email: 'ayesha.khan@seekho.edu.pk',      name: 'Ayesha Khan',      quizzes: [[20,20,'Biology',1],[19,20,'English',4],[18,20,'Urdu',8],[17,20,'Chemistry',13],[20,20,'Mathematics',18]] },
  { email: 'zainab.ahmed@seekho.edu.pk',     name: 'Zainab Ahmed',     quizzes: [[14,20,'Mathematics',3],[12,20,'Physics',7],[16,20,'Chemistry',11],[13,20,'Biology',16],[15,20,'English',22]] },
  { email: 'maryam.hussain@seekho.edu.pk',   name: 'Maryam Hussain',   quizzes: [[17,20,'Pakistan Studies',2],[16,20,'Urdu',6],[18,20,'English',10],[15,20,'Biology',15],[19,20,'Mathematics',21]] },
  { email: 'khadija.siddiqui@seekho.edu.pk', name: 'Khadija Siddiqui', quizzes: [[9,20,'Chemistry',4],[8,20,'Physics',8],[10,20,'Mathematics',12],[11,20,'Biology',17],[7,20,'English',24]] },
  { email: 'sara.nawaz@seekho.edu.pk',       name: 'Sara Nawaz',       quizzes: [[16,20,'English',1],[17,20,'Urdu',5],[15,20,'Pakistan Studies',9],[18,20,'Biology',14],[16,20,'Chemistry',20]] },
  { email: 'amna.raza@seekho.edu.pk',        name: 'Amna Raza',        quizzes: [[19,20,'Mathematics',2],[20,20,'Physics',6],[18,20,'Computer Science',10],[17,20,'Biology',15],[19,20,'Chemistry',21]] },
  { email: 'hira.baig@seekho.edu.pk',        name: 'Hira Baig',        quizzes: [[13,20,'Biology',3],[11,20,'Chemistry',7],[14,20,'Physics',11],[12,20,'Mathematics',16],[10,20,'Urdu',23]] },
  { email: 'nadia.iqbal@seekho.edu.pk',      name: 'Nadia Iqbal',      quizzes: [[15,20,'Computer Science',2],[16,20,'Mathematics',5],[14,20,'Physics',9],[17,20,'Chemistry',14],[15,20,'Biology',20]] },
  { email: 'rabia.tariq@seekho.edu.pk',      name: 'Rabia Tariq',      quizzes: [[18,20,'Urdu',1],[17,20,'English',4],[19,20,'Pakistan Studies',8],[16,20,'Biology',13],[18,20,'Mathematics',19]] },
  { email: 'sana.chaudhry@seekho.edu.pk',    name: 'Sana Chaudhry',    quizzes: [[6,20,'Physics',5],[7,20,'Chemistry',9],[8,20,'Mathematics',13],[5,20,'Biology',18],[9,20,'English',25]] },
  { email: 'iqra.jamil@seekho.edu.pk',       name: 'Iqra Jamil',       quizzes: [[20,20,'English',1],[19,20,'Urdu',4],[18,20,'Pakistan Studies',7],[20,20,'Biology',12],[17,20,'Mathematics',17]] },
  { email: 'ahmed.raza@seekho.edu.pk',       name: 'Ahmed Raza',       quizzes: [[16,20,'Computer Science',2],[17,20,'Mathematics',5],[15,20,'Physics',8],[18,20,'Chemistry',13],[16,20,'Biology',19]] },
  { email: 'muhammad.ali@seekho.edu.pk',     name: 'Muhammad Ali',     quizzes: [[14,20,'Mathematics',3],[13,20,'Physics',7],[15,20,'Chemistry',11],[12,20,'Biology',16],[16,20,'Computer Science',22]] },
  { email: 'usman.ghani@seekho.edu.pk',      name: 'Usman Ghani',      quizzes: [[19,20,'Physics',1],[18,20,'Mathematics',4],[20,20,'Computer Science',8],[17,20,'Chemistry',13],[19,20,'Biology',19]] },
  { email: 'hassan.mirza@seekho.edu.pk',     name: 'Hassan Mirza',     quizzes: [[8,20,'Chemistry',4],[7,20,'Physics',8],[9,20,'Mathematics',12],[6,20,'Biology',17],[10,20,'English',24]] },
  { email: 'bilal.sheikh@seekho.edu.pk',     name: 'Bilal Sheikh',     quizzes: [[17,20,'Pakistan Studies',2],[16,20,'Urdu',6],[18,20,'English',10],[15,20,'History',15],[17,20,'Biology',21]] },
  { email: 'hamza.abbasi@seekho.edu.pk',     name: 'Hamza Abbasi',     quizzes: [[20,20,'Computer Science',1],[19,20,'Mathematics',4],[18,20,'Physics',7],[20,20,'Chemistry',12],[19,20,'Biology',17]] },
  { email: 'imran.butt@seekho.edu.pk',       name: 'Imran Butt',       quizzes: [[11,20,'Mathematics',3],[10,20,'Physics',7],[12,20,'Chemistry',11],[9,20,'Biology',16],[13,20,'English',23]] },
  { email: 'farhan.qureshi@seekho.edu.pk',   name: 'Farhan Qureshi',   quizzes: [[15,20,'Urdu',2],[16,20,'Pakistan Studies',5],[14,20,'English',9],[17,20,'Biology',14],[15,20,'Mathematics',20]] },
];

// ─── THREADS ─────────────────────────────────────────────────────────────────
const THREADS = [
  { title: 'Tips for studying Mathematics effectively',           content: 'Share your best math study strategies! I have been struggling with calculus and need advice from seniors.',               hashtags: '#math #study #tips #calculus',           email: 'fatima.malik@seekho.edu.pk',     Name: 'Fatima Malik',     day: 1 },
  { title: 'Help needed with Organic Chemistry reactions',        content: 'Can someone explain SN1 and SN2 mechanisms clearly? I keep confusing them in my tests.',                                hashtags: '#chemistry #organic #help #reactions',  email: 'ahmed.raza@seekho.edu.pk',       Name: 'Ahmed Raza',       day: 1 },
  { title: 'Best resources for A-Level Physics',                  content: 'Looking for good books and online resources for A-Level Physics. Past papers especially needed.',                       hashtags: '#physics #alevel #resources #books',    email: 'usman.ghani@seekho.edu.pk',      Name: 'Usman Ghani',      day: 2 },
  { title: 'English essay writing techniques',                    content: 'How do you structure a compelling argumentative essay? My English teacher says my arguments are weak.',                 hashtags: '#english #writing #essay #tips',        email: 'ayesha.khan@seekho.edu.pk',      Name: 'Ayesha Khan',      day: 2 },
  { title: 'Biology diagrams - importance and practice',          content: 'Biology diagrams are worth 30% of our exam. Let us discuss the most important ones and how to draw them perfectly.',   hashtags: '#biology #diagrams #practice #exam',   email: 'maryam.hussain@seekho.edu.pk',   Name: 'Maryam Hussain',   day: 3 },
  { title: 'Computer Science programming basics',                 content: 'I am new to programming. What language should a beginner start with? Python or Java for FSc level?',                   hashtags: '#cs #programming #coding #beginner',   email: 'hamza.abbasi@seekho.edu.pk',     Name: 'Hamza Abbasi',     day: 3 },
  { title: 'Time management strategies during exam season',       content: 'Exam season is here. How do you all manage to cover multiple subjects without burning out?',                           hashtags: '#exams #timemanagement #study #stress', email: 'sara.nawaz@seekho.edu.pk',       Name: 'Sara Nawaz',       day: 4 },
  { title: 'Islamiat important topics for board exam 2024',       content: 'Please share which topics of Islamiat carry the most marks. I want to focus my revision properly.',                    hashtags: '#islamiat #board #exam #2024',          email: 'rabia.tariq@seekho.edu.pk',      Name: 'Rabia Tariq',      day: 4 },
  { title: 'Urdu poetry analysis and appreciation',               content: 'Let us discuss the poetry of Allama Iqbal and Faiz Ahmed Faiz. What themes appear most frequently in board exams?',   hashtags: '#urdu #poetry #literature #iqbal',     email: 'iqra.jamil@seekho.edu.pk',       Name: 'Iqra Jamil',       day: 5 },
  { title: 'Pakistan Studies - Important dates to remember',      content: 'I made a list of all important dates for Pakistan Studies. Sharing with everyone. Key events from 1857 to 1947.',      hashtags: '#pakstudies #dates #history #board',   email: 'bilal.sheikh@seekho.edu.pk',     Name: 'Bilal Sheikh',     day: 5 },
  { title: 'Economics concepts simplified for students',          content: 'Supply and demand, elasticity, market structures - let us break these down together for our upcoming economics paper.', hashtags: '#economics #concepts #study #fsc',      email: 'hassan.mirza@seekho.edu.pk',     Name: 'Hassan Mirza',     day: 6 },
  { title: 'Trigonometry solved examples and practice',           content: 'Uploading solved trigonometry problems here. Hope this helps everyone preparing for their math exams.',                hashtags: '#math #trigonometry #practice #solved', email: 'amna.raza@seekho.edu.pk',        Name: 'Amna Raza',        day: 6 },
  { title: 'Study group for Biology finals - join here!',         content: 'Starting a virtual study group for Biology finals. We will cover all chapters systematically. DM to join.',           hashtags: '#biology #studygroup #finals #group',  email: 'zainab.ahmed@seekho.edu.pk',     Name: 'Zainab Ahmed',     day: 7 },
  { title: 'How to improve your Urdu essay writing?',             content: 'My Urdu essays always get average marks. Any seniors who can guide on proper structure and vocabulary usage?',         hashtags: '#urdu #essay #improve #tips',          email: 'farhan.qureshi@seekho.edu.pk',   Name: 'Farhan Qureshi',   day: 7 },
  { title: 'Physics formulas cheat sheet',                        content: 'I have compiled all important Physics formulas in one sheet. From mechanics to electromagnetism. Sharing here!',       hashtags: '#physics #formulas #cheatsheet #fsc',  email: 'muhammad.ali@seekho.edu.pk',     Name: 'Muhammad Ali',     day: 8 },
  { title: 'Morning vs night study - which is better?',           content: 'I study best at night but my parents want me to wake up early. What works for you all? Any scientific evidence?',     hashtags: '#study #tips #discussion #habits',     email: 'hira.baig@seekho.edu.pk',        Name: 'Hira Baig',        day: 9 },
  { title: 'Best apps for learning Chemistry',                    content: 'Are there any good mobile apps that help with Chemistry concepts? I need something interactive for revision.',          hashtags: '#chemistry #apps #learning #mobile',   email: 'nadia.iqbal@seekho.edu.pk',      Name: 'Nadia Iqbal',      day: 9 },
  { title: 'How to tackle exam anxiety?',                         content: 'I freeze up during exams even when I know the material. Please share techniques to manage test anxiety.',              hashtags: '#anxiety #exams #mentalhealth #tips',  email: 'sana.chaudhry@seekho.edu.pk',    Name: 'Sana Chaudhry',    day: 10 },
  { title: 'Mathematics past papers - where to find them?',       content: 'Looking for authentic past papers for Mathematics from 2015 to 2024. Any good websites or sources?',                  hashtags: '#math #pastpapers #resources #board',  email: 'khadija.siddiqui@seekho.edu.pk', Name: 'Khadija Siddiqui', day: 10 },
  { title: 'Online learning vs classroom - your thoughts?',       content: 'With Seekho and other platforms available, do you think online learning is replacing traditional classrooms effectively?', hashtags: '#online #learning #discussion #future', email: 'imran.butt@seekho.edu.pk',       Name: 'Imran Butt',       day: 11 },
  { title: 'Environmental Science key topics for exam',           content: 'What are the most important Environmental Science topics for FSc Part 2? Biodiversity and pollution are must-knows.', hashtags: '#envscience #topics #fsc #biology',    email: 'fatima.malik@seekho.edu.pk',     Name: 'Fatima Malik',     day: 12 },
  { title: 'Computer networking basics explained',                content: 'OSI model, TCP/IP, protocols - let us explain these networking concepts to help CS students prepare better.',           hashtags: '#cs #networking #concepts #study',     email: 'hamza.abbasi@seekho.edu.pk',     Name: 'Hamza Abbasi',     day: 13 },
  { title: 'Calculus tips for beginners',                        content: 'Limits, derivatives and integrals confused me too at first. Here are the strategies that finally made them click.',    hashtags: '#math #calculus #beginners #tips',     email: 'usman.ghani@seekho.edu.pk',      Name: 'Usman Ghani',      day: 14 },
  { title: 'Notable works of Pakistani literature',               content: 'Let us compile a list of important Pakistani literary works that appear in Urdu and English board exams.',             hashtags: '#literature #pakistan #urdu #english', email: 'ayesha.khan@seekho.edu.pk',      Name: 'Ayesha Khan',      day: 15 },
  { title: 'Career guidance for FSc students',                    content: 'Pre-medical or pre-engineering? What factors should guide our choice? Seniors please share your experience.',          hashtags: '#career #guidance #fsc #future',       email: 'ahmed.raza@seekho.edu.pk',       Name: 'Ahmed Raza',       day: 16 },
];

// ─── FEEDBACK ─────────────────────────────────────────────────────────────────
const FEEDBACKS = [
  { Name: 'Fatima Malik',     user: 'fatima.malik@seekho.edu.pk',     Rating: 5, Satisfaction: 'Very Satisfied', Feedback: 'Seekho has completely changed the way I study! The quizzes are incredibly helpful for exam preparation.',  day: 2 },
  { Name: 'Ayesha Khan',      user: 'ayesha.khan@seekho.edu.pk',      Rating: 5, Satisfaction: 'Very Satisfied', Feedback: 'Amazing platform for Pakistani students. The content is perfectly aligned with our board exam syllabus.',    day: 3 },
  { Name: 'Amna Raza',        user: 'amna.raza@seekho.edu.pk',        Rating: 5, Satisfaction: 'Very Satisfied', Feedback: 'I love the discussion forums. I can connect with peers and get help at any time of the day.',             day: 4 },
  { Name: 'Usman Ghani',      user: 'usman.ghani@seekho.edu.pk',      Rating: 5, Satisfaction: 'Very Satisfied', Feedback: 'The quiz system is excellent. My scores have improved dramatically since I started using Seekho.',         day: 5 },
  { Name: 'Iqra Jamil',       user: 'iqra.jamil@seekho.edu.pk',       Rating: 5, Satisfaction: 'Very Satisfied', Feedback: 'Best educational app I have ever used. Highly recommend to all FSc students in Pakistan.',                day: 6 },
  { Name: 'Hamza Abbasi',     user: 'hamza.abbasi@seekho.edu.pk',     Rating: 5, Satisfaction: 'Very Satisfied', Feedback: 'The community feature is fantastic. Made so many study friends and study groups through Seekho.',         day: 7 },
  { Name: 'Rabia Tariq',      user: 'rabia.tariq@seekho.edu.pk',      Rating: 5, Satisfaction: 'Very Satisfied', Feedback: 'Very user-friendly interface and the content quality is absolutely top-notch. Keep it up!',               day: 8 },
  { Name: 'Maryam Hussain',   user: 'maryam.hussain@seekho.edu.pk',   Rating: 5, Satisfaction: 'Very Satisfied', Feedback: 'Seekho helped me score 88% in my mid-term exams. I am so grateful for this platform!',                   day: 9 },
  { Name: 'Ahmed Raza',       user: 'ahmed.raza@seekho.edu.pk',       Rating: 4, Satisfaction: 'Satisfied',      Feedback: 'Great app overall. Would love more content on Computer Science and programming topics.',                  day: 5 },
  { Name: 'Sara Nawaz',       user: 'sara.nawaz@seekho.edu.pk',       Rating: 4, Satisfaction: 'Satisfied',      Feedback: 'Really helpful for exam prep. The interface is clean and easy to navigate. Loving it so far.',            day: 6 },
  { Name: 'Muhammad Ali',     user: 'muhammad.ali@seekho.edu.pk',     Rating: 4, Satisfaction: 'Satisfied',      Feedback: 'Good experience overall. The quiz topics could be expanded to cover more subjects in depth.',              day: 8 },
  { Name: 'Nadia Iqbal',      user: 'nadia.iqbal@seekho.edu.pk',      Rating: 4, Satisfaction: 'Satisfied',      Feedback: 'The platform is very useful for studying. Loading times could be a bit faster on slow connections.',       day: 10 },
  { Name: 'Bilal Sheikh',     user: 'bilal.sheikh@seekho.edu.pk',     Rating: 4, Satisfaction: 'Satisfied',      Feedback: 'I enjoy using Seekho daily. Some more practice questions per quiz would make it even better.',             day: 11 },
  { Name: 'Farhan Qureshi',   user: 'farhan.qureshi@seekho.edu.pk',   Rating: 4, Satisfaction: 'Satisfied',      Feedback: 'Solid educational platform. Would be perfect with video lecture support added to each subject.',           day: 13 },
  { Name: 'Hira Baig',        user: 'hira.baig@seekho.edu.pk',        Rating: 3, Satisfaction: 'Neutral',        Feedback: 'Decent app but it needs more variety in quiz topics. Some subjects have very few questions.',              day: 7 },
  { Name: 'Hassan Mirza',     user: 'hassan.mirza@seekho.edu.pk',     Rating: 3, Satisfaction: 'Neutral',        Feedback: 'The app works well but I expected more advanced features like progress tracking and performance graphs.',   day: 12 },
  { Name: 'Zainab Ahmed',     user: 'zainab.ahmed@seekho.edu.pk',     Rating: 3, Satisfaction: 'Neutral',        Feedback: 'Average experience overall. The content is good but the community section needs better moderation.',       day: 14 },
  { Name: 'Khadija Siddiqui', user: 'khadija.siddiqui@seekho.edu.pk', Rating: 2, Satisfaction: 'Dissatisfied',  Feedback: 'App crashes sometimes during quizzes which is very frustrating. Also needs more topics to be covered.',    day: 10 },
  { Name: 'Imran Butt',       user: 'imran.butt@seekho.edu.pk',       Rating: 2, Satisfaction: 'Dissatisfied',  Feedback: 'The quiz questions are sometimes too easy. Needs harder questions that match actual board exam difficulty.', day: 15 },
  { Name: 'Sana Chaudhry',    user: 'sana.chaudhry@seekho.edu.pk',    Rating: 1, Satisfaction: 'Very Dissatisfied', Feedback: 'App is very slow on my phone and takes too long to load. Needs significant performance improvements.', day: 16 },
];

// ─── SEEDING FUNCTIONS ────────────────────────────────────────────────────────
async function seedCollection(collectionName, documents, getDoc) {
  console.log(`\nSeeding ${collectionName}...`);
  let count = 0;
  for (const item of documents) {
    try {
      await addDoc(collection(db, collectionName), getDoc(item));
      count++;
      process.stdout.write(`  ✓ ${count}/${documents.length}\r`);
    } catch (e) {
      console.error(`  ✗ Failed: ${e.message}`);
    }
  }
  console.log(`  Done: ${count} records added to ${collectionName}`);
}

async function main() {
  console.log('=== Seekho Database Seeder ===\n');

  // 1. Seed users (students)
  await seedCollection('users', STUDENTS, (u) => ({
    ...u,
    id: `user-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: daysAgo(Math.floor(Math.random() * 60) + 30),
  }));

  // 2. Seed users (teachers)
  await seedCollection('users', TEACHERS, (u) => ({
    ...u,
    id: `user-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: daysAgo(Math.floor(Math.random() * 90) + 60),
  }));

  // 3. Seed quiz scores
  console.log('\nSeeding MediumQuizScores...');
  let scoreCount = 0;
  for (const student of STUDENT_QUIZ_PLANS) {
    for (const [score, totalQuestions, subject, daysOffset] of student.quizzes) {
      try {
        await addDoc(collection(db, 'MediumQuizScores'), {
          userId: student.email,
          email: student.email,
          name: student.name,
          score,
          totalQuestions,
          subject,
          elapsedMinutes: Math.floor(Math.random() * 15) + 8,
          elapsedSeconds: Math.floor(Math.random() * 60),
          timestamp: daysAgo(daysOffset, Math.floor(Math.random() * 12)),
        });
        scoreCount++;
      } catch (e) {
        console.error(`  ✗ Score failed: ${e.message}`);
      }
    }
  }
  console.log(`  Done: ${scoreCount} quiz scores added`);

  // 4. Seed threads
  await seedCollection('threadData', THREADS, (t) => ({
    id: `thread-${Math.random().toString(36).substr(2, 9)}`,
    title: t.title,
    content: t.content,
    hashtags: t.hashtags,
    Name: t.Name,
    email: t.email,
    Image: '',
    createdAt: daysAgo(t.day, Math.floor(Math.random() * 8)),
  }));

  // 5. Seed feedback
  await seedCollection('feedback', FEEDBACKS, (f) => ({
    Name: f.Name,
    user: f.user,
    Rating: f.Rating,
    Satisfaction: f.Satisfaction,
    Feedback: f.Feedback,
    createdAt: daysAgo(f.day, Math.floor(Math.random() * 6)),
  }));

  console.log('\n=== Seeding complete! ===');
  process.exit(0);
}

main().catch(e => { console.error('Fatal error:', e); process.exit(1); });
