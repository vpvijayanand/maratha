import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import "dotenv/config";

const adapter = new PrismaPg(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.notification.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.newsPost.deleteMany();
  await prisma.learningArticle.deleteMany();
  await prisma.advertisement.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("Mathat@2026", 10);

  // ════════════════════════════════════════════
  // 1. ADMIN USER
  // ════════════════════════════════════════════
  const admin = await prisma.user.create({
    data: {
      name: "Mathat Admin",
      nameTamil: "மாதத் நிர்வாகி",
      email: "admin@mathat.com",
      passwordHash,
      phone: "+91 9876543210",
      role: "ADMIN",
      subscription: "PLATINUM",
      isVerified: true,
    },
  });
  console.log("✅ Admin created:", admin.email);

  // ════════════════════════════════════════════
  // 2. NORMAL USER — Priya S.
  // ════════════════════════════════════════════
  const priya = await prisma.user.create({
    data: {
      name: "Priya Subramanian",
      nameTamil: "பிரியா சுப்பிரமணியன்",
      email: "priya@mathat.com",
      passwordHash,
      phone: "+91 9876500001",
      role: "USER",
      subscription: "GOLD",
      isVerified: true,
      profile: {
        create: {
          status: "APPROVED",
          gender: "FEMALE",
          dateOfBirth: new Date("1997-06-15"),
          maritalStatus: "NEVER_MARRIED",
          motherTongue: "Tamil",
          heightCm: 162,
          weightKg: 55,
          complexion: "Fair",
          foodPreference: "VEGETARIAN",
          education: "M.Tech",
          fieldOfStudy: "Computer Science",
          institution: "IIT Madras",
          profession: "Software Engineer",
          company: "Infosys",
          designation: "Senior Developer",
          workLocation: "Chennai",
          annualIncome: "₹12-20 Lakh",
          city: "Chennai",
          state: "Tamil Nadu",
          nativePlace: "Madurai",
          willingToRelocate: "Open",
          birthTime: "05:30 AM",
          birthPlace: "Madurai",
          lagna: "Simmam",
          rasi: "Mithunam",
          rasiTamil: "மிதுனம்",
          natchathiram: "Thiruvathirai",
          natchathiramTamil: "திருவாதிரை",
          padam: 2,
          rasiChart: {
            Mesham: ["Su"],
            Mithunam: ["Mo", "Ra"],
            Simmam: ["La", "Me"],
            Kanni: ["Ve"],
            Thulam: ["Ma"],
            Dhanusu: ["Ju"],
            Kumbam: ["Sa"],
            Meenam: ["Ke"],
          },
          navamsaChart: {
            Rishabam: ["Su", "Me"],
            Kadagam: ["Mo"],
            Simmam: ["La"],
            Viruchigam: ["Ma", "Ke"],
            Dhanusu: ["Ju"],
            Magaram: ["Ve"],
            Meenam: ["Sa", "Ra"],
          },
          familyType: "NUCLEAR",
          fatherName: "S. Subramanian",
          fatherOccupation: "Professor, IIT Madras",
          motherName: "Lakshmi S.",
          motherOccupation: "Doctor",
          siblings: "1 brother (married), 1 sister",
          familyStatus: "Upper Middle",
          familyValues: "Moderate",
          expAgeMin: 28,
          expAgeMax: 34,
          expHeightMin: 170,
          expHeightMax: 185,
          expEducation: "B.Tech / M.Tech / MBA",
          expLocation: "Chennai, Bangalore",
          expDiet: "Vegetarian",
          about: "அன்பான குடும்பத்தில் வளர்ந்த, படித்த, தொழில் வல்லுனர். இசை, நடனம், சமையல் ஆகியவற்றில் ஆர்வம். எளிமையான, புரிதல் உள்ள வாழ்க்கைத்துணையை எதிர்பார்க்கிறேன்.",
          matchScore: 85,
          completeness: 95,
          isPremium: true,
          photos: ["/profiles/priya-1.jpg", "/profiles/priya-2.jpg"],
        },
      },
    },
  });
  console.log("✅ User created:", priya.email);

  // ════════════════════════════════════════════
  // 3. MORE USERS (from mock profiles)
  // ════════════════════════════════════════════
  const arjun = await prisma.user.create({
    data: {
      name: "Arjun Ramasamy",
      nameTamil: "அர்ஜுன் ராமசாமி",
      email: "arjun@mathat.com",
      passwordHash,
      role: "USER",
      subscription: "SILVER",
      isVerified: true,
      profile: {
        create: {
          status: "APPROVED",
          gender: "MALE",
          dateOfBirth: new Date("1995-03-22"),
          maritalStatus: "NEVER_MARRIED",
          heightCm: 178,
          weightKg: 72,
          complexion: "Wheatish",
          foodPreference: "NON_VEGETARIAN",
          education: "MBA",
          institution: "IIM Bangalore",
          profession: "Business Analyst",
          company: "TCS",
          annualIncome: "₹15-25 Lakh",
          city: "Bangalore",
          nativePlace: "Coimbatore",
          willingToRelocate: "Yes",
          birthTime: "08:15 AM",
          birthPlace: "Coimbatore",
          lagna: "Mesham",
          rasi: "Rishabam",
          rasiTamil: "ரிஷபம்",
          natchathiram: "Rohini",
          natchathiramTamil: "ரோகிணி",
          padam: 3,
          rasiChart: {
            Mesham: ["La", "Su", "Me"],
            Rishabam: ["Mo", "Ve"],
            Kadagam: ["Ma"],
            Simmam: ["Ju"],
            Thulam: ["Sa"],
            Viruchigam: ["Ra"],
            Meenam: ["Ke"],
          },
          navamsaChart: {
            Mesham: ["La"],
            Mithunam: ["Su"],
            Kadagam: ["Mo", "Me"],
            Simmam: ["Ma", "Ke"],
            Dhanusu: ["Ju", "Ve"],
            Magaram: ["Sa"],
            Kumbam: ["Ra"],
          },
          familyType: "JOINT",
          fatherName: "R. Ramasamy",
          fatherOccupation: "Businessman",
          motherName: "Meenakshi R.",
          motherOccupation: "Homemaker",
          siblings: "2 sisters (1 married)",
          familyValues: "Traditional",
          about: "வணிக குடும்பத்தில் பிறந்த, IIM-இல் படித்த, தொழில் ஆர்வமுள்ள இளைஞன். கிரிக்கெட், பயணம், புத்தகம் படிப்பது ஆகியவற்றில் ஆர்வம்.",
          matchScore: 78,
          completeness: 88,
          isPremium: false,
        },
      },
    },
  });

  const meera = await prisma.user.create({
    data: {
      name: "Meera Krishnan",
      nameTamil: "மீரா கிருஷ்ணன்",
      email: "meera@mathat.com",
      passwordHash,
      role: "USER",
      subscription: "BASIC",
      isVerified: false,
      profile: {
        create: {
          status: "PENDING",
          gender: "FEMALE",
          dateOfBirth: new Date("1998-11-08"),
          maritalStatus: "NEVER_MARRIED",
          heightCm: 158,
          weightKg: 52,
          foodPreference: "VEGETARIAN",
          education: "MBBS",
          institution: "Madras Medical College",
          profession: "Doctor",
          city: "Madurai",
          nativePlace: "Madurai",
          rasi: "Kanni",
          rasiTamil: "கன்னி",
          natchathiram: "Hastham",
          natchathiramTamil: "ஹஸ்தம்",
          rasiChart: {
            Mesham: ["Su"],
            Kanni: ["Mo", "La"],
            Dhanusu: ["Ju"],
            Magaram: ["Sa", "Ke"],
            Meenam: ["Ve", "Me"],
            Kadagam: ["Ra"],
          },
          navamsaChart: {
            Rishabam: ["Mo"],
            Mithunam: ["Su", "La"],
            Thulam: ["Ju", "Ve"],
            Magaram: ["Sa", "Ma"],
            Kumbam: ["Ra"],
            Simmam: ["Ke", "Me"],
          },
          familyType: "NUCLEAR",
          fatherOccupation: "Government Officer",
          motherOccupation: "Teacher",
          siblings: "1 brother",
          familyValues: "Moderate",
          about: "மருத்துவராக பணிபுரிவதில் மிகுந்த ஆர்வம். எளிமையான வாழ்க்கை விரும்புகிறேன்.",
          matchScore: 72,
          completeness: 70,
        },
      },
    },
  });

  const karthik = await prisma.user.create({
    data: {
      name: "Karthik Velan",
      nameTamil: "கார்த்திக் வேலன்",
      email: "karthik@mathat.com",
      passwordHash,
      role: "USER",
      subscription: "GOLD",
      isVerified: true,
      profile: {
        create: {
          status: "APPROVED",
          gender: "MALE",
          dateOfBirth: new Date("1994-01-25"),
          maritalStatus: "NEVER_MARRIED",
          heightCm: 175,
          weightKg: 68,
          foodPreference: "VEGETARIAN",
          education: "M.S.",
          institution: "Stanford University",
          profession: "Data Scientist",
          company: "Google",
          annualIncome: "₹50+ Lakh",
          city: "San Francisco",
          state: "California",
          country: "USA",
          nativePlace: "Thanjavur",
          willingToRelocate: "Open",
          birthTime: "06:42 AM",
          birthPlace: "Thanjavur",
          lagna: "Simmam",
          rasi: "Meenam",
          rasiTamil: "மீனம்",
          natchathiram: "Uthirattathi",
          natchathiramTamil: "உத்திரட்டாதி",
          padam: 1,
          rasiChart: {
            Simmam: ["La", "Su"],
            Meenam: ["Mo"],
            Mesham: ["Me", "Ve"],
            Kadagam: ["Ma"],
            Thulam: ["Ju"],
            Magaram: ["Sa"],
            Viruchigam: ["Ra"],
            Rishabam: ["Ke"],
          },
          navamsaChart: {
            Simmam: ["La"],
            Kanni: ["Su", "Me"],
            Meenam: ["Mo"],
            Mesham: ["Ve"],
            Mithunam: ["Ma"],
            Dhanusu: ["Ju"],
            Kumbam: ["Sa"],
            Thulam: ["Ra", "Ke"],
          },
          familyType: "NUCLEAR",
          fatherOccupation: "Retired Professor",
          motherOccupation: "Music Teacher",
          siblings: "1 sister (married)",
          familyValues: "Moderate",
          expAgeMin: 25,
          expAgeMax: 30,
          expEducation: "B.Tech / M.Tech / MBBS",
          expDiet: "Vegetarian",
          about: "Google-இல் பணிபுரியும் டேட்டா விஞ்ஞானி. இசை, யோகா, பயணம் ஆகியவற்றில் ஆர்வம். தமிழ் பண்பாட்டை மதிக்கும் குடும்பத்தில் வளர்ந்தவன்.",
          matchScore: 90,
          completeness: 98,
          isPremium: true,
        },
      },
    },
  });

  const divya = await prisma.user.create({
    data: {
      name: "Divya Narayanan",
      nameTamil: "திவ்யா நாராயணன்",
      email: "divya@mathat.com",
      passwordHash,
      role: "USER",
      subscription: "SILVER",
      isVerified: true,
      profile: {
        create: {
          status: "APPROVED",
          gender: "FEMALE",
          dateOfBirth: new Date("1996-09-12"),
          maritalStatus: "NEVER_MARRIED",
          heightCm: 165,
          weightKg: 58,
          foodPreference: "EGGETARIAN",
          education: "B.E.",
          institution: "Anna University",
          profession: "UI/UX Designer",
          company: "Zoho",
          annualIncome: "₹8-12 Lakh",
          city: "Chennai",
          nativePlace: "Trichy",
          rasi: "Thulam",
          rasiTamil: "துலாம்",
          natchathiram: "Swathi",
          natchathiramTamil: "சுவாதி",
          rasiChart: {
            Thulam: ["Mo", "La"],
            Mesham: ["Su"],
            Rishabam: ["Me"],
            Mithunam: ["Ve"],
            Kadagam: ["Ma", "Ra"],
            Dhanusu: ["Ju"],
            Magaram: ["Sa", "Ke"],
          },
          navamsaChart: {
            Mesham: ["La", "Mo"],
            Mithunam: ["Su"],
            Simmam: ["Me", "Ve"],
            Thulam: ["Ma"],
            Dhanusu: ["Ju"],
            Kumbam: ["Sa"],
            Meenam: ["Ra", "Ke"],
          },
          familyType: "NUCLEAR",
          fatherOccupation: "Engineer",
          motherOccupation: "Homemaker",
          siblings: "No siblings",
          familyValues: "Liberal",
          about: "படைப்பாற்றல் மிக்க வடிவமைப்பாளர். பயணம், ஓவியம், இசை ஆகியவற்றில் ஆர்வம்.",
          matchScore: 80,
          completeness: 82,
        },
      },
    },
  });

  console.log("✅ Users + profiles seeded:", [arjun.email, meera.email, karthik.email, divya.email].join(", "));

  // ════════════════════════════════════════════
  // 4. NEWS POSTS
  // ════════════════════════════════════════════
  await prisma.newsPost.createMany({
    data: [
      {
        title: "Community Temple Renovation Complete",
        titleTamil: "சமூக கோயில் புனரமைப்பு நிறைவு",
        content: "The historic Meenakshi Amman Temple community hall renovation has been completed after 2 years of work.",
        contentTamil: "வரலாற்று சிறப்பு மிக்க மீனாட்சி அம்மன் கோயில் சமூக மண்டப புனரமைப்பு 2 ஆண்டுகள் பணிக்குப் பின் நிறைவடைந்துள்ளது.",
        category: "community_updates",
        tags: ["temple", "renovation", "madurai"],
        authorId: admin.id,
      },
      {
        title: "Annual Matrimony Meet 2026",
        titleTamil: "ஆண்டு திருமண சந்திப்பு 2026",
        content: "Register for the grand Mathat Community Matrimony Meet to be held in Chennai on July 15, 2026.",
        contentTamil: "சென்னையில் ஜூலை 15, 2026 அன்று நடைபெறவுள்ள மாதத் சமூக திருமண சந்திப்புக்கு பதிவு செய்யுங்கள்.",
        category: "events",
        tags: ["matrimony", "meet", "chennai"],
        authorId: admin.id,
      },
      {
        title: "Dr. Meera Wins National Award",
        titleTamil: "டாக்டர் மீரா தேசிய விருது வென்றார்",
        content: "Community member Dr. Meera Krishnan has been awarded the National Young Doctor Award 2026.",
        contentTamil: "சமூக உறுப்பினர் டாக்டர் மீரா கிருஷ்ணன் 2026 தேசிய இளம் மருத்துவர் விருதை வென்றுள்ளார்.",
        category: "achievements",
        tags: ["award", "doctor", "achievement"],
        authorId: admin.id,
      },
      {
        title: "Tamil New Year Celebration Photos",
        titleTamil: "தமிழ் புத்தாண்டு கொண்டாட்ட புகைப்படங்கள்",
        content: "Check out the wonderful photos from our community Tamil New Year celebration held across 5 cities.",
        contentTamil: "5 நகரங்களில் நடைபெற்ற சமூக தமிழ் புத்தாண்டு கொண்டாட்டத்தின் அழகான புகைப்படங்களைப் பாருங்கள்.",
        category: "events",
        tags: ["tamil_new_year", "celebration", "photos"],
        authorId: admin.id,
      },
      {
        title: "Marriage Tips: Horoscope Matching Guide",
        titleTamil: "திருமண குறிப்புகள்: ஜாதக பொருத்த வழிகாட்டி",
        content: "A comprehensive guide to understanding the 10 Poruthams in Tamil matrimony tradition.",
        contentTamil: "தமிழ் திருமண மரபில் 10 பொருத்தங்களைப் புரிந்துகொள்ள ஒரு விரிவான வழிகாட்டி.",
        category: "matrimony_tips",
        tags: ["horoscope", "porutham", "guide"],
        authorId: admin.id,
      },
    ],
  });
  console.log("✅ 5 news posts seeded");

  // ════════════════════════════════════════════
  // 5. LEARNING ARTICLES
  // ════════════════════════════════════════════
  await prisma.learningArticle.createMany({
    data: [
      {
        title: "Understanding the 10 Poruthams",
        titleTamil: "10 பொருத்தங்களைப் புரிந்துகொள்ளுதல்",
        content: "A detailed explanation of each Porutham — Dina, Gana, Mahendra, Stree Dheerga, Yoni, Rasi, Rasiyathipathy, Vasya, Rajju, and Vedha.",
        contentTamil: "ஒவ்வொரு பொருத்தத்தின் விரிவான விளக்கம் — தின, கண, மகேந்திர, ஸ்திரீ தீர்க்க, யோனி, ராசி, ராசியாதிபத்ய, வச்ய, ரஜ்ஜு, மற்றும் வேதை.",
        category: "astrology",
        tags: ["porutham", "astrology", "matching"],
        readTimeMin: 12,
      },
      {
        title: "How to Write a Great Matrimony Profile",
        titleTamil: "சிறந்த திருமண சுயவிவரத்தை எப்படி எழுதுவது",
        content: "Tips and examples for creating an attractive and honest matrimony profile.",
        contentTamil: "கவர்ச்சிகரமான மற்றும் நேர்மையான திருமண சுயவிவரத்தை உருவாக்குவதற்கான குறிப்புகள்.",
        category: "profile_tips",
        tags: ["profile", "tips", "matrimony"],
        readTimeMin: 8,
      },
      {
        title: "Mathat Community History & Heritage",
        titleTamil: "மாதத் சமூக வரலாறு & பாரம்பரியம்",
        content: "Explore the rich history, traditions, and cultural heritage of the Mathat community.",
        contentTamil: "மாதத் சமூகத்தின் வளமான வரலாறு, மரபுகள் மற்றும் கலாச்சார பாரம்பரியத்தை ஆராயுங்கள்.",
        category: "culture",
        tags: ["history", "heritage", "culture"],
        readTimeMin: 15,
      },
      {
        title: "Marriage Registration Process in Tamil Nadu",
        titleTamil: "தமிழ்நாட்டில் திருமணப் பதிவு செயல்முறை",
        content: "Step-by-step guide to registering your marriage under the Hindu Marriage Act in Tamil Nadu.",
        contentTamil: "தமிழ்நாட்டில் இந்து திருமணச் சட்டத்தின் கீழ் உங்கள் திருமணத்தைப் பதிவு செய்வதற்கான படிப்படியான வழிகாட்டி.",
        category: "legal",
        tags: ["legal", "registration", "marriage"],
        readTimeMin: 10,
      },
      {
        title: "Preparing for the First Meeting",
        titleTamil: "முதல் சந்திப்புக்கு தயாராதல்",
        content: "Practical advice on what to discuss, what to wear, and how to make a good impression.",
        contentTamil: "என்ன பேசுவது, எப்படி உடையணிவது, நல்ல முதல் தோற்றத்தை ஏற்படுத்துவது என்ற நடைமுறை ஆலோசனைகள்.",
        category: "relationship",
        tags: ["meeting", "tips", "relationship"],
        readTimeMin: 6,
      },
    ],
  });
  console.log("✅ 5 learning articles seeded");

  // ════════════════════════════════════════════
  // 6. ADVERTISEMENTS
  // ════════════════════════════════════════════
  await prisma.advertisement.createMany({
    data: [
      {
        title: "Wedding of Priya & Arjun",
        titleTamil: "பிரியா & அர்ஜுன் திருமணம்",
        description: "Cordially invited to the wedding on June 10, 2026 at Sri Meenakshi Temple, Madurai.",
        type: "wedding_invitation",
        startDate: new Date("2026-04-01"),
        endDate: new Date("2026-06-10"),
        isActive: true,
      },
      {
        title: "Tamil New Year Greetings",
        titleTamil: "தமிழ் புத்தாண்டு வாழ்த்துக்கள்",
        description: "Wishing the entire Mathat community a prosperous Tamil New Year 2026!",
        type: "festival_greeting",
        startDate: new Date("2026-04-14"),
        endDate: new Date("2026-04-20"),
        isActive: true,
      },
      {
        title: "Vel Murugan Silks – Grand Sale",
        titleTamil: "வேல் முருகன் பட்டுகள் – பெரிய விற்பனை",
        description: "Up to 50% off on wedding sarees and dhotis. Visit our store in T.Nagar, Chennai.",
        type: "business_promotion",
        startDate: new Date("2026-04-01"),
        endDate: new Date("2026-05-31"),
        isActive: true,
      },
      {
        title: "Community Sports Day 2026",
        titleTamil: "சமூக விளையாட்டு நாள் 2026",
        description: "Annual sports day at YMCA Grounds, Chennai. Register now for cricket, volleyball, and more.",
        type: "community_event",
        startDate: new Date("2026-05-01"),
        endDate: new Date("2026-05-15"),
        isActive: true,
      },
    ],
  });
  console.log("✅ 4 advertisements seeded");

  // ════════════════════════════════════════════
  // 7. CHAT MESSAGES (between Priya & Arjun)
  // ════════════════════════════════════════════
  await prisma.chatMessage.createMany({
    data: [
      { senderId: arjun.id, receiverId: priya.id, text: "வணக்கம் பிரியா! உங்கள் சுயவிவரம் மிகவும் நன்றாக உள்ளது.", read: true, createdAt: new Date("2026-04-15T10:00:00Z") },
      { senderId: priya.id, receiverId: arjun.id, text: "நன்றி அர்ஜுன்! உங்கள் சுயவிவரமும் அருமை.", read: true, createdAt: new Date("2026-04-15T10:05:00Z") },
      { senderId: arjun.id, receiverId: priya.id, text: "நீங்கள் சென்னையில் தானே? நான் பெங்களூரில் இருக்கிறேன்.", read: true, createdAt: new Date("2026-04-15T10:10:00Z") },
      { senderId: priya.id, receiverId: arjun.id, text: "ஆமாம், சென்னையில் Infosys-இல் வேலை செய்கிறேன்.", read: true, createdAt: new Date("2026-04-15T10:15:00Z") },
      { senderId: arjun.id, receiverId: priya.id, text: "அருமை! நாம் ஒருமுறை சந்திக்கலாமா?", read: false, createdAt: new Date("2026-04-16T09:00:00Z") },
    ],
  });

  // Chat between Karthik & Divya
  await prisma.chatMessage.createMany({
    data: [
      { senderId: karthik.id, receiverId: divya.id, text: "Hi Divya! I saw your profile, very impressive design portfolio.", read: true, createdAt: new Date("2026-04-16T14:00:00Z") },
      { senderId: divya.id, receiverId: karthik.id, text: "Thank you Karthik! Google-ல working-ஆ? Awesome!", read: true, createdAt: new Date("2026-04-16T14:10:00Z") },
      { senderId: karthik.id, receiverId: divya.id, text: "Yes! Currently in SF, but planning to move back to India soon.", read: false, createdAt: new Date("2026-04-17T08:00:00Z") },
    ],
  });
  console.log("✅ Chat messages seeded");

  // ════════════════════════════════════════════
  // 8. NOTIFICATIONS
  // ════════════════════════════════════════════
  await prisma.notification.createMany({
    data: [
      { userId: priya.id, type: "match", title: "புதிய பொருத்தம்!", message: "அர்ஜுன் உங்களுக்கு 78% பொருத்தம்.", link: "/matches" },
      { userId: priya.id, type: "chat", title: "புதிய செய்தி", message: "அர்ஜுன் உங்களுக்கு செய்தி அனுப்பியுள்ளார்.", link: "/chat" },
      { userId: arjun.id, type: "profile", title: "சுயவிவரம் அங்கீகரிக்கப்பட்டது", message: "உங்கள் சுயவிவரம் நிர்வாகியால் அங்கீகரிக்கப்பட்டது.", link: "/profile/me" },
      { userId: karthik.id, type: "match", title: "புதிய பொருத்தம்!", message: "திவ்யா உங்களுக்கு 80% பொருத்தம்.", link: "/matches" },
      { userId: meera.id, type: "system", title: "சுயவிவரம் நிலுவையில்", message: "உங்கள் சுயவிவரம் மதிப்பாய்வுக்கு காத்திருக்கிறது.", link: "/profile/me" },
      { userId: admin.id, type: "system", title: "புதிய சுயவிவரம்", message: "மீரா கிருஷ்ணன் சுயவிவரம் ஒப்புதலுக்கு காத்திருக்கிறது.", link: "/admin/profiles" },
    ],
  });
  console.log("✅ Notifications seeded");

  // ════════════════════════════════════════════
  // SUMMARY
  // ════════════════════════════════════════════
  const userCount = await prisma.user.count();
  const profileCount = await prisma.profile.count();
  const newsCount = await prisma.newsPost.count();
  const learnCount = await prisma.learningArticle.count();
  const adCount = await prisma.advertisement.count();
  const chatCount = await prisma.chatMessage.count();
  const notifCount = await prisma.notification.count();

  console.log("\n═══════════════════════════════════════");
  console.log("🎉 SEED COMPLETE!");
  console.log(`   Users:          ${userCount}`);
  console.log(`   Profiles:       ${profileCount}`);
  console.log(`   News Posts:     ${newsCount}`);
  console.log(`   Learning:       ${learnCount}`);
  console.log(`   Ads:            ${adCount}`);
  console.log(`   Chat Messages:  ${chatCount}`);
  console.log(`   Notifications:  ${notifCount}`);
  console.log("═══════════════════════════════════════");
  console.log("\n🔑 LOGIN CREDENTIALS:");
  console.log("   Admin:  admin@mathat.com / Mathat@2026");
  console.log("   User:   priya@mathat.com / Mathat@2026");
  console.log("   User:   arjun@mathat.com / Mathat@2026");
  console.log("   User:   meera@mathat.com / Mathat@2026");
  console.log("   User:   karthik@mathat.com / Mathat@2026");
  console.log("   User:   divya@mathat.com / Mathat@2026");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
