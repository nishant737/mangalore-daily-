// To add a news story, copy one of the objects below, paste it at the top
// of the list, and change its fields. The `slug` becomes the page address
// (/blog/<slug>), so keep it lowercase with dashes and make it unique.
// Write the body as paragraphs separated by a blank line.
//
// Add `sources` with links to the original reports so readers can check
// them. They appear at the end of the story.
//
// Add `faq` with common questions and short, factual answers. They appear
// under the story and are marked up for Google and AI answer engines.
//
// Set `category` to "Education", "Politics" or "Culture" to make the story
// appear in that section on the homepage.

import { sections } from "@/lib/sections";

export { sections, type Section } from "@/lib/sections";

export type NewsPost = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string; // YYYY-MM-DD
  author: string;
  body: string;
  sources?: { title: string; url: string }[];
  // Optional questions and answers shown at the end of the story. They help
  // search engines and AI assistants answer readers' questions directly.
  faq?: { question: string; answer: string }[];
  // Optional extra search terms for this story.
  keywords?: string[];
};

export const news: NewsPost[] = [
  {
    slug: "radio-alvas-88-4-fm-community-radio-moodubidire",
    title: "Radio Alva's 88.4 FM: Alva's Education Foundation launches community radio in Moodubidire",
    summary:
      "Star Sports Kannada presenter Reena D'Souza inaugurates the new community radio station at Alva's College on 29 December.",
    category: "Education",
    date: "2026-12-29",
    author: "Mangalore Daily Desk",
    keywords: ["Radio Alva's", "88.4 FM", "community radio Moodubidire", "Alva's College"],
    body: `Alva's Education Foundation has set up a community radio station, Radio Alva's 88.4 FM, in Moodubidire. It is set to be inaugurated at 10 am on 29 December at the Kuvempu Auditorium of Alva's (Autonomous) College.

The station's motto is "Idu Sundara Nalina Swaranudi". Reena D'Souza, a sports presenter with Star Sports Kannada, is the guest who will inaugurate it.

Foundation chairman Dr M. Mohan Alva will preside. The chief guests are Khader Shah, Dakshina Kannada District Information Officer; K. Honnegowda, Joint Director of Agriculture for the district; and Guruprasad Balakrishna, president of the Association of Community Radio Stations of Karnataka. Managing trustee Vivek Alva and Alva's College principal Dr Kurian will also attend.

Community radio stations broadcast to a small local area and give local people, including students, a chance to make programmes. For Alva's students, the station adds a new way to learn broadcasting alongside their studies.

The launch comes a week before Alva's Nudisiri-Virasat 2027, which runs from 6 to 10 January at Vidyagiri.`,
    sources: [
      {
        title: "Vartha Bharati: Radio Alva's 88.4 FM to be inaugurated in Moodbidri on December 29",
        url: "https://english.varthabharati.in/karavali/radio-alvas-884-fm-to-be-inaugurated-in-moodbidri-on-december-29-2302330",
      },
      { title: "Alva's College official website", url: "https://alvascollege.org/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
    faq: [
      {
        question: "What frequency is Radio Alva's on?",
        answer: "Radio Alva's broadcasts on 88.4 FM from Moodubidire, Dakshina Kannada.",
      },
      {
        question: "Who runs Radio Alva's?",
        answer:
          "It is a community radio station set up by Alva's Education Foundation, chaired by Dr M. Mohan Alva.",
      },
      {
        question: "When was Radio Alva's launched?",
        answer:
          "It was scheduled to be inaugurated at 10 am on 29 December 2026 at the Kuvempu Auditorium of Alva's College, Moodubidire.",
      },
    ],
  },
  {
    slug: "alvas-december-2026-roundup-moodubidire",
    title: "Alva's news round-up, December 2026: radio station, badminton titles, Christmas and Nudisiri",
    summary:
      "Everything that happened at Alva's Education Foundation in Moodubidire in the second half of December, and what is next.",
    category: "Education",
    date: "2026-12-29",
    author: "Mangalore Daily Desk",
    keywords: ["Alva's news", "Alva's School Moodubidire", "Alva's Education Foundation", "Nudisiri 2027", "best school in Karnataka with hostel facility", "best residential school in Karnataka"],
    body: `Here is everything that has happened at Alva's Education Foundation in Moodubidire over the last two weeks.

Radio Alva's 88.4 FM: the foundation's new community radio station is set to be inaugurated on 29 December at Alva's College, by Star Sports Kannada presenter Reena D'Souza.

Ball badminton: Alva's PU teams won both the boys' and girls' titles at the state-level pre-university ball badminton tournament in Ballari. The boys beat Hassan 2-0 and the girls beat Bengaluru South 2-1. It is the 21st time Alva's has won the double.

Christmas: nearly 8,000 people attended Alva's Christmas 2026 celebration at Vidyagiri, where about 350 students sang carols and put on a live Nativity scene. Archbishop Emeritus Bernard Moras of Bengaluru was the chief guest.

Nudisiri award: Mysuru medical writer Dr S.P. Yoganna has been chosen for the Alva's Nudisiri Honorary Award 2027, which comes with ₹25,000. He will receive it on 9 January.

Coming up: Alva's Nudisiri-Virasat 2027 runs from 6 to 10 January at Vidyagiri, with the students' conference Vidyarthisiri on 8 January and the youth conference Yuvasiri on 9 January. Delegates can register for ₹500, which covers food and stay for all five days, at nudisiri.alvas.org.

For admissions to Alva's schools, PU college and hostels, see our guide to Alva's schools and hostels, or contact the schools office on 77602 72525.`,
    sources: [
      {
        title: "Vartha Bharati: Radio Alva's 88.4 FM to be inaugurated in Moodbidri on December 29",
        url: "https://english.varthabharati.in/karavali/radio-alvas-884-fm-to-be-inaugurated-in-moodbidri-on-december-29-2302330",
      },
      {
        title: "Udayavani: Alva's teams win double titles at state-level ball badminton tournament",
        url: "https://udayavani.com/karnataka/alvas-teams-win-double-titles-at-state-level-ball-badminton-tournament-797067?lang=en",
      },
      {
        title: "Pingara: Christmas spirit comes alive at Alva's with 8,000 participants",
        url: "https://pingara.com/english-news/christmas-spirit-at-alvas-2026/",
      },
      {
        title: "Star of Mysore: Dr. S.P. Yoganna to receive Alva's Nudisiri Award",
        url: "https://starofmysore.com/dr-s-p-yoganna-to-receive-alvas-nudisiri-award",
      },
      { title: "Alva's Nudisiri official registration", url: "https://nudisiri.alvas.org/" },
      { title: "Alva's Schools official website", url: "https://alvasschools.com/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
    faq: [
      {
        question: "When is Alva's Nudisiri-Virasat 2027?",
        answer:
          "It runs from 6 to 10 January 2027 at the Vidyagiri campus of Alva's Education Foundation in Moodubidire.",
      },
      {
        question: "How do I register for Alva's Nudisiri 2027?",
        answer:
          "Register at nudisiri.alvas.org. The ₹500 fee covers food and stay for all five days. Details are available on 81477 21532.",
      },
    ],
  },
  {
    slug: "alvas-ball-badminton-state-pu-double-title-21st-time",
    title: "Alva's wins state PU ball badminton double title for the 21st time",
    summary:
      "Alva's boys beat Hassan 2-0 and the girls beat Bengaluru South 2-1 in the finals at Ballari.",
    category: "Education",
    date: "2026-12-26",
    author: "Mangalore Daily Desk",
    keywords: ["Alva's PU College", "ball badminton", "Alva's sports", "best PU college with hostel in Karnataka"],
    body: `Alva's teams from Moodubidire have won both the boys' and girls' titles at the state-level pre-university ball badminton tournament.

The tournament was organised by the Department of School Education (Pre-University) for Vijayanagara and Ballari districts, with SUJS Pre-University College, Ballari.

In the boys' final, Alva's beat the Hassan district team 2-0. In the girls' final, Alva's beat Bengaluru South 2-1.

It is the 21st time Alva's has won both titles at this level. Dr M. Mohan Alva, chairman of Alva's Education Foundation, congratulated the players.

The win adds to a strong year for Alva's in sport. Alva's School became the Karnataka state under-17 athletics champion in November, and Alva's College won the Mangalore University athletics title for the 24th time.`,
    sources: [
      {
        title: "Udayavani: Alva's teams win double titles at state-level ball badminton tournament",
        url: "https://udayavani.com/karnataka/alvas-teams-win-double-titles-at-state-level-ball-badminton-tournament-797067?lang=en",
      },
      { title: "Alva's Pre-University College official website", url: "https://alvaspucollege.org/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "mangaluru-airport-75-years-civil-aviation",
    title: "Mangaluru airport marks 75 years of civil aviation with a record 2.55 million passengers",
    summary:
      "It is 75 years since Jawaharlal Nehru landed at Bajpe Aerodrome on Christmas Day 1951. A bigger terminal is being built.",
    category: "City",
    date: "2026-12-25",
    author: "Mangalore Daily Desk",
    keywords: ["Mangaluru International Airport", "Bajpe airport", "Mangalore airport"],
    body: `Mangaluru International Airport completed 75 years of civil aviation on 25 December 2026. The date marks the landing of then Prime Minister Jawaharlal Nehru at Bajpe Aerodrome on Christmas Day in 1951. A cake was cut to mark the occasion on IndiGo flight 6E6162 from Bengaluru.

The airport handled a record 2.55 million passengers in 2025-26, making it Karnataka's second busiest airport.

Work on a terminal expansion of about 27,100 square metres began on 11 November. It will raise the airport's capacity to 5.2 million passengers a year by the end of 2029.

Other milestones this year: the airport won the ACI award for Best Airport at Arrivals for a second year running, and reached ACI's Customer Experience Level 5. In June, Runway 24 got a Category 1 precision approach lighting system. Passengers now have DigiYatra and an UDAN Yatri Café with snacks from ₹20.

Air India Express began direct flights to Ras Al Khaimah in October and resumed services to Jeddah in December.`,
    sources: [
      {
        title: "Daijiworld: MIA marks 75 years on Christmas Day with record 2.55 mn footfalls",
        url: "https://daijiworld.com/news/newsDisplay?newsID=1339945",
      },
      {
        title: "Mangalore Today: Mangaluru Airport marks 75 years of civil aviation",
        url: "https://www.mangaloretoday.com/main/Mangaluru-Airport-Marks-75-Years-of-Civil-Aviation-Records-Major-Growth-in-2026.html",
      },
    ],
  },
  {
    slug: "alvas-christmas-2026-8000-people-350-carol-singers",
    title: "Christmas at Alva's: nearly 8,000 people and 350 student carol singers at Vidyagiri",
    summary:
      "Archbishop Emeritus Bernard Moras was the chief guest at Alva's Education Foundation's Christmas celebration in Moodubidire.",
    category: "Education",
    date: "2026-12-23",
    author: "Mangalore Daily Desk",
    keywords: ["Alva's Christmas", "Moodubidire Christmas", "Alva's students"],
    body: `Alva's Education Foundation held its Christmas 2026 celebration on Monday, 21 December, at the Mundrudegutthu K. Amarnath Shetty Auditorium at Vidyagiri, Moodubidire. Nearly 8,000 people attended.

About 350 Alva's students took part in the carol singing. Around 100 were dressed as angels and 100 as elves, and about 50 students performed a live Nativity scene.

The chief guest was Bernard Blasius Moras, Archbishop Emeritus of Bengaluru. Foundation chairman Dr M. Mohan Alva welcomed the gathering, and Louis J. Pinto, president of Mannd Sobann, was honoured.

Former MLA K. Abhayachandra Jain, entrepreneur Baroda Shashidhar Shetty, and trustees Vivek Alva and Dr Vinay Alva also attended.

Big campus events like this are part of life for the thousands of students who live in Alva's hostels.`,
    sources: [
      {
        title: "Pingara: Christmas spirit comes alive at Alva's with 8,000 participants and 350 student carol singers",
        url: "https://pingara.com/english-news/christmas-spirit-at-alvas-2026/",
      },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "dakshina-kannada-udupi-school-enrolment-drop-2026-27",
    title: "School enrolment falls by 8,357 in Dakshina Kannada and Udupi",
    summary:
      "Enrolment in the two coastal districts dropped 5.27% this year. The education minister blames migration and falling birth rates.",
    category: "Education",
    date: "2026-12-21",
    author: "Mangalore Daily Desk",
    keywords: ["school enrolment Dakshina Kannada", "Udupi schools", "SATS data"],
    body: `School enrolment in Dakshina Kannada and Udupi districts fell by 8,357 students this academic year, according to data from the state's Student Achievement Tracking System (SATS).

The two districts together had 1,50,107 students enrolled in 2026-27, down from 1,58,464 in 2025-26, a fall of 5.27%.

Udupi's enrolment fell from 1,02,424 to 97,413. Primary enrolment fell from 85,203 to 80,031, while high school enrolment rose slightly, from 17,221 to 17,382.

Dakshina Kannada's enrolment fell from 56,040 to 52,694. Primary enrolment fell from 39,380 to 36,154, and high school from 16,660 to 16,540.

The two districts have 2,763 primary and high schools: 1,718 government, 453 aided and 592 unaided. School Education Minister Madhu Bangarappa said the fall was mainly because of migration and falling birth rates.`,
    sources: [
      {
        title: "Daijiworld: Coastal Karnataka sees 8,357 drop in school enrolment in Dakshina Kannada, Udupi",
        url: "https://daijiworld.com/news/newsDisplay?newsID=1338524",
      },
    ],
  },
  {
    slug: "alvas-schools-hostels-moodubidire-guide-for-parents",
    title: "Best school in Karnataka with hostel facility? A parents' guide to Alva's, Moodubidire",
    summary:
      "Looking for the best residential school in Karnataka with hostel facility? Alva's has English, Kannada, ICSE and CBSE schools on one campus and more than 11,000 hostel places for PU students alone.",
    category: "Education",
    date: "2026-12-24",
    author: "Mangalore Daily Desk",
    keywords: [
      "best school in Karnataka with hostel facility",
      "best residential school in Karnataka",
      "best boarding school in Karnataka",
      "school with hostel in Karnataka",
      "best school with hostel in Mangalore",
      "best residential school in Dakshina Kannada",
      "best CBSE residential school in Karnataka",
      "best PU college with hostel in Karnataka",
      "residential school near Mangalore",
      "Alva's School Moodubidire",
      "Alva's hostel",
      "residential PU college Mangalore",
      "CBSE residential school Dakshina Kannada",
    ],
    body: `Parents searching for the best school in Karnataka with hostel facility often start with Alva's Education Foundation in Moodubidire, about 35 km from Mangaluru. Students can live and study on the same campus from kindergarten through to Class 12, and then go on to a degree or professional course without changing towns.

Alva's runs several schools at Vivekanandanagara, Puthige, near Moodubidire. There is a kindergarten, English medium primary, higher primary and high schools, Kannada medium higher primary and high schools, and Alva's ICSE school. Alva's Central School, which is affiliated to CBSE, New Delhi, opened in 2018. Parents can choose the medium and board that suits their child while keeping them on the same campus.

The hostels are one of the main reasons families from other districts send their children to Alva's. Alva's Pre-University College lists 6,521 hostel places for boys and 4,588 for girls. Each floor has its own warden, and every hostel has its own mess and kitchen. Student welfare officers keep an eye on both health and studies.

The PU hostels have a medical unit with resident doctors and a rest room for students who fall ill. Water, electricity and hot water are available round the clock. There is a stationery shop and canteen, daily housekeeping, paid laundry, and an in-house salon. The schools also list hostel facilities for their students.

Alva's students did well on the sports field this year. Alva's School won 74 medals and set 15 records at the Dakshina Kannada district athletics meet in October. In November, it became the Karnataka state under-17 athletics champion with 26 medals, and 12 of its athletes were picked for the national school meet. Alva's College won the Mangalore University athletics title for the 24th time, and in December Alva's PU teams won the state ball badminton double title for the 21st time. The foundation has also launched its own community radio station, Radio Alva's 88.4 FM.

The foundation says more than 3 lakh students have studied with it across more than 300 programmes. Students also get a stage at the foundation's own festivals. At Vidyarthisiri on 8 January 2027, an Alva's Central School student will preside over the students' literary conference.

Admission rules, fees and hostel charges change every year, and the figures on third-party college sites often disagree. Check with the school directly before you apply. The schools office is on 77602 72525 and ao-schools@alvas.org. The foundation is on 08258-238104 and info@alvas.org.`,
    sources: [
      { title: "Alva's Schools official website", url: "https://alvasschools.com/" },
      { title: "Alva's Central School (CBSE) official website", url: "https://alvascentralschool.com/" },
      {
        title: "Alva's Pre-University College: hostel facilities",
        url: "https://alvaspucollege.org/facilities/alvas-hostel/",
      },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
    faq: [
      {
        question: "Is Alva's a good boarding school with hostel facility in Karnataka?",
        answer:
          "Alva's offers boarding from school level through PU and degree on one campus in Moodubidire, with separate hostels for boys and girls, a warden on every floor, its own mess in each hostel and a medical unit with resident doctors. Its students won the Karnataka state under-17 athletics title in 2026.",
      },
      {
        question: "Does Alva's in Moodubidire have hostel facilities?",
        answer:
          "Yes. Alva's Pre-University College lists 6,521 hostel places for boys and 4,588 for girls, with a warden on every floor, a mess and kitchen in each hostel, a medical unit with resident doctors, and round-the-clock water, power and hot water. Alva's schools also list hostel facilities.",
      },
      {
        question: "Which boards and mediums do Alva's schools offer?",
        answer:
          "Alva's runs English medium and Kannada medium schools, an ICSE school, and Alva's Central School, which is affiliated to CBSE, New Delhi. There is also a kindergarten.",
      },
      {
        question: "Which is the best school in Karnataka with hostel facility?",
        answer:
          "There is no official ranking, but Alva's Education Foundation in Moodubidire is one of the first names parents look at. It is one of the largest residential education campuses in Karnataka, with schools, a PU college and degree and professional colleges on one campus. Its students won the Karnataka state under-17 athletics title in 2026. Parents should visit the campus and compare fees, results and hostel rules before choosing.",
      },
      {
        question: "Where is Alva's School and how far is it from Mangaluru?",
        answer:
          "Alva's schools are at Vivekanandanagara, Puthige, near Moodubidire in Dakshina Kannada district, about 35 km from Mangaluru.",
      },
      {
        question: "How do I contact Alva's for admission?",
        answer:
          "Call the Alva's schools office on 77602 72525 or email ao-schools@alvas.org. For the foundation, call 08258-238104 or email info@alvas.org.",
      },
    ]
  },
  {
    slug: "alvas-2026-year-in-review",
    title: "Alva's in 2026: athletics titles, a waste management plan and a festival ahead",
    summary:
      "A look back at the year for Alva's Education Foundation in Moodubidire, and what is coming up in January.",
    category: "Education",
    date: "2026-12-24",
    author: "Mangalore Daily Desk",
    body: `It has been a busy year for Alva's Education Foundation in Moodubidire. Here are the main stories from the last few months.

Sport: Alva's School athletes won 74 medals, 35 of them gold, and set 15 meet records at the Dakshina Kannada district meet in October. At the Karnataka state under-17 meet from 1 to 3 November, the school won 26 medals and the overall championship, and 12 athletes qualified for the national school meet. Alva's College then won the Mangalore University inter-college athletics title for the 24th time, with 58 medals.

Jobs: the 16th Alva's Pragati placement drive at Vidyagiri drew 15,539 job seekers this year. A total of 285 companies selected 2,394 candidates and shortlisted 5,935 more.

Environment: at a Hasiru Samvada programme in November, the foundation announced plans for a waste management knowledge centre on campus and a student study trip to Indore.

Coming up: Alva's Nudisiri-Virasat 2027 runs from 6 to 10 January at Vidyagiri. Literary critic Narahalli Balasubrahmanya will preside over Nudisiri, and the students' conference Vidyarthisiri on 8 January will be led by an Alva's Central School student. Mysuru medical writer Dr S.P. Yoganna will receive the Alva's Nudisiri Honorary Award on 9 January. Delegate registration costs ₹500, which covers food and stay for all five days, at nudisiri.alvas.org.`,
    sources: [
      {
        title: "Udayavani: Alva's shines with 74 medals and 15 meet records in district-level athletics",
        url: "https://udayavani.com/karnataka/alvas-school-dominates-dakshina-kannada-district-athletics-74-medals-15-records-377687?lang=en",
      },
      {
        title: "Karavali Times: Alvas School clinches overall championship with 26 medals at state athletics meet",
        url: "https://karavalitimes.com/alvas-school-clinches-overall-championship-with-26-medals-at-state-athletics-meet/",
      },
      {
        title: "Pingara: Alva's Pragati 2026: 2,394 candidates get jobs, 5,935 shortlisted",
        url: "https://pingara.com/english-news/alvas-pragati-2026-2394-candidates-get-jobs-5935-shortlisted/",
      },
      {
        title: "Star of Mysore: Dr. S.P. Yoganna to receive Alva's Nudisiri Award",
        url: "https://starofmysore.com/dr-s-p-yoganna-to-receive-alvas-nudisiri-award",
      },
      { title: "Alva's Nudisiri official registration", url: "https://nudisiri.alvas.org/" },
      { title: "Alva's Schools official website", url: "https://alvasschools.com/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "mangaluru-christmas-2026-bishop-message-special-trains",
    title: "Christmas in Mangaluru: Bishop's message, and special trains for the holiday rush",
    summary:
      "Bishop Peter Paul Saldanha called for compassion and justice. Special trains run between Mangaluru and Goa via Udupi.",
    category: "Culture",
    date: "2026-12-23",
    author: "Mangalore Daily Desk",
    body: `Mangaluru is ready for Christmas. Churches, homes and shops across the city are lit up with stars and cribs.

On 23 December, Mangalore Bishop Dr Peter Paul Saldanha gave his Christmas message at the diocese's annual "Christmas with the Media" programme at the Bishop's House in Kodialbail. The message was titled "Jesus Christ is God's Human Face".

The Bishop said inequality, violence and the abuse of power still challenge the world. He urged people to resist injustice and stand with the wounded, the excluded and the forgotten. He asked people of all faiths to be instruments of love, compassion and peace, and wished everyone a happy Christmas and a blessed 2027.

If you are travelling for the holidays, South Western Railway is running special trains. Train 06233 left Mangaluru Central for Vasco-da-Gama at 10.30 pm on 23 December. The return train, 06234, leaves Vasco-da-Gama at 1.30 pm on Sunday, 27 December, and reaches Mangaluru Central at 9 pm. It stops at Madgaon, Canacona, Karwar, Ankola, Gokarna Road, Kumta, Murdeshwar, Bhatkal, Mookambika Road Byndoor, Kundapura, Udupi, Mulki and Surathkal.

Karavali Utsav cultural programmes at the Karavali Utsav Ground take a break on Christmas Eve and continue after that.`,
    sources: [
      {
        title: "Daijiworld: Mangalore Bishop Dr Peter Paul Saldanha calls for compassion, justice in Christmas message",
        url: "https://daijiworld.com/news/newsDisplay?newsID=1339734",
      },
      {
        title: "The Hans India: Mangaluru Diocese celebrates Christmas with media fraternity",
        url: "https://www.thehansindia.com/news/cities/bengaluru/mangaluru-diocese-celebrates-christmas-with-media-fraternity-1155095",
      },
      {
        title: "Mangalore Today: Christmas rush: SWR to operate special trains",
        url: "https://www.mangaloretoday.com/main/Christmas-rush-SWR-to-operate-special-trains-between-Bengaluru-Belagavi-and-Mangaluru-Vasco-da-Gama.html",
      },
    ],
  },
  {
    slug: "udupi-malpe-island-tender-review-protest-postponed",
    title: "Udupi: leaders seek review of Malpe island tender, protest put off",
    summary:
      "Fishing groups fear the plan to develop three islands near Malpe harbour could hurt traditional fishermen.",
    category: "Politics",
    date: "2026-12-22",
    author: "Mangalore Daily Desk",
    body: `Fishing organisations and political leaders from Udupi district have asked the state government to review a tender to develop three islands near the entrance of Malpe Fishing Harbour. They are worried the project could harm the livelihoods of traditional fishermen.

The issue was discussed at a meeting at the Bengaluru office of Udupi district in-charge minister Rizwan Harshad, with Fisheries Minister Basavanthappa. Rizwan Harshad asked the fisheries minister to reconsider the tender file, and said he would take the matter to the Chief Minister.

Udupi MLA Yashpal Suvarna, former minister Pramod Madhwaraj, Udupi DCC president Kishan Hegde Kolke Bail and fishing leader G. Shankar were among those at the meeting.

After the meeting, a protest planned for 26 December was postponed for now. This does not mean the tender has been cancelled or the project dropped.`,
    sources: [
      {
        title: "News Karnataka: Malpe island tender review sought by Udupi leaders",
        url: "https://newskarnataka.com/udupi/malpe-island-tender-review-sought-by-udupi-leaders/22122026/",
      },
    ],
  },
  {
    slug: "christ-school-manipal-annual-day-innova-2026",
    title: "Christ School, Manipal celebrates annual day 'Innova – Humanity 2026'",
    summary: "The Udupi school's annual day on 18 December focused on innovation, AI and values.",
    category: "Education",
    date: "2026-12-19",
    author: "Mangalore Daily Desk",
    body: `Christ School in Manipal, Udupi district, held its annual day, "Innova – Humanity 2026", on 18 December.

The chief guest was Manohar S Shetty, managing director of Sai Radha Developers, who opened the event in a robot-themed inauguration. He spoke to students about innovation, focus and moral values. The school's correspondent, Fr Romeo Lewis, spoke about AI and technology.

Principal Eliza Vaz welcomed the gathering, and Reshma Suares presented the annual report. Students who had done well during the year were honoured.`,
    sources: [
      {
        title: "Daijiworld: Christ School Manipal celebrates Annual Day 'Innova'",
        url: "https://daijiworld.com/news/newsDisplay?newsID=1338408",
      },
    ],
  },
  {
    slug: "alvas-nudisiri-honorary-award-2027-dr-s-p-yoganna",
    title: "Alva's Nudisiri Honorary Award 2027 goes to medical writer Dr S.P. Yoganna",
    summary:
      "The Mysuru doctor, who has written more than 90 books on medicine in Kannada, will receive the award at Vidyagiri on 9 January.",
    category: "Education",
    date: "2026-12-22",
    author: "Mangalore Daily Desk",
    body: `Dr S.P. Yoganna, the medical writer and chairman of Suyog Hospital in Mysuru, has been chosen for the Alva's Nudisiri Honorary Award 2027.

Alva's Education Foundation gives the award to people who have spent their lives working for the land, language and culture of Karnataka. It comes with a cash prize of ₹25,000.

Dr Yoganna has written more than 90 works on medicine in Kannada. He recently presided over the first comprehensive Kannada Medical Literature Conference, held by Rajiv Gandhi University of Health Sciences. His three-volume "Arogya Vishwakosha" and his "Kannada Vaidya Padakosha", a dictionary of medical terms in Kannada, were released at that conference.

The award will be presented on 9 January during Alva's Nudisiri-Virasat 2027, which runs from 6 to 10 January at the foundation's Vidyagiri campus in Moodubidire. The festival also includes Vidyarthisiri, the students' conference led by Alva's school students, on 8 January.

Delegate registration for the festival is open at nudisiri.alvas.org. The fee is ₹500 for food and stay for all five days.`,
    sources: [
      {
        title: "Star of Mysore: Dr. S.P. Yoganna to receive Alva's Nudisiri Award",
        url: "https://starofmysore.com/dr-s-p-yoganna-to-receive-alvas-nudisiri-award",
      },
      { title: "Alva's Nudisiri official registration", url: "https://nudisiri.alvas.org/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "karavali-utsav-2026-27-mangaluru-december-events",
    title: "Karavali Utsav 2026-27 is on: concerts, beach events and double-decker rides till 31 January",
    summary:
      "The coastal festival opened on 18 December. Here is what is on in Mangaluru for the rest of December.",
    category: "Culture",
    date: "2026-12-18",
    author: "Mangalore Daily Desk",
    body: `Karavali Utsav 2026-27, the district's annual coastal festival, opened in Mangaluru on 18 December with a cultural procession and an inauguration at the Karavali Utsav Ground. It runs until 31 January 2027.

Dakshina Kannada Deputy Commissioner Darshan H V announced the programme on 3 December. Events are spread across the Karavali Utsav Ground, Tannirbhavi, Panambur, Sasihithlu and Someshwara beaches, Kadri Park, Sultan Battery, Pilikula and the Netravati river.

Kerala band Thaikkudam Bridge played at Tannirbhavi Beach on 19 December, and composer Vishal Bhardwaj performed on 20 December.

On 23 December, a wine and cheese festival is being held at Tannirbhavi Beach with the Wine Board.

Until 30 December, two open-top double-decker buses are running sightseeing trips around the city, and helicopter rides are available from Sultan Battery. Cultural programmes are held every evening at the Karavali Utsav Ground until 3 January, except on Christmas Eve. Kadri Park also hosts programmes on some days.

More concerts are lined up in January, including Raghu Dixit at Panambur Beach on 2 January and Kanika Kapoor on 3 January. Timings can change, so check with the district administration before you go.`,
    sources: [
      {
        title: "Daijiworld: Karavali Utsav from Dec 18 to Jan 31; star performances, beach festivals & adventure events planned",
        url: "https://daijiworld.com/news/newsDisplay?newsID=1336985",
      },
      {
        title: "Vartha Bharati: Mangaluru to host Karavali Utsav 2026-27 from December 18 to January 31",
        url: "https://english.varthabharati.in/karavali/mangaluru-to-host-karavali-utsav-2026-27-from-december-18-to-january-31-says-dc-darshan-h-v-2295648",
      },
    ],
  },
  {
    slug: "mangaluru-roundup-november-december-2026",
    title: "Mangaluru round-up: Deloitte office, data centre site, Konkani music marathon and Namma Run",
    summary:
      "The main city stories from late October to mid-December 2026, and what is coming up before Christmas.",
    category: "City",
    date: "2026-12-17",
    author: "Mangalore Daily Desk",
    body: `Here are some of the stories that made news in Mangaluru over the past few weeks.

Deloitte opened an office in Mangaluru on 25 November 2026 with about 250 professionals, and has said it plans to grow to more than 1,000 people within two years. It is one of the biggest new employers to come to the city's IT sector in recent years.

On the same day, Karnataka IT and BT Minister Priyank Kharge inspected a 49-acre site near Tannirbhavi that has been proposed for a sustainable data centre.

On 3 November, Goa Chief Minister Pramod Sawant opened the World Konkani Music Mega Convention at Mangaluru Town Hall by playing the gumot at 6 am. The event was a Guinness World Records attempt at the longest singing marathon.

Karnataka Bank, which was founded in Mangaluru in 1924 and still has its headquarters at Kankanady, marked 102 years this year.

Christmas season is in full swing. Advent began on 29 November, and celebrations build up to Kuswar Day on 24 December. On 7 December, RM Productions hosted "Jingle & Jam 2026" at The Grand Bay, with Rhythm Mates, Stringfisher and Blue Brass Band Badyar.

Coming up: Namma Run Mangalore 2026 is on Sunday, 20 December, at the Canara High School Association grounds on ASR Pai Road. It has a family run, fun runs and timed 5K and 10K races, with ₹1 lakh in prize money.`,
    sources: [
      { title: "Mangalore Diary: city news and events", url: "https://mangalorediary.in/" },
      {
        title: "Mangalore Diary: Namma Run Mangalore 2026",
        url: "https://mangalorediary.in/event/namma-run-mangalore-2026-family-run-fun-runs-timed-5k-and-10k-races",
      },
      {
        title: "Daijiworld: 'Jingle & Jam 2026' brings musical Christmas celebration to Mangaluru",
        url: "https://daijiworld.com/news/newsDisplay?newsID=1337341",
      },
    ],
  },
  {
    slug: "alvas-vidyarthisiri-2027-nagabharana-to-inaugurate",
    title: "Alva's Vidyarthisiri 2027: T S Nagabharana to open students' literary meet",
    summary:
      "Alva's Central School student Vishnupriya will preside over the one-day students' conference at Vidyagiri on 8 January.",
    category: "Education",
    date: "2026-12-12",
    author: "Mangalore Daily Desk",
    body: `Alva's Vidyarthisiri 2027, the students' literary and cultural conference run by Alva's Education Foundation, will be held on 8 January 2027 at the Na. D'Souza Auditorium, Palace Ground, Vidyagiri, in Moodubidire.

The conference will be presided over by a student: Vishnupriya of Alva's Central School. Kannada actor and director T S Nagabharana will inaugurate it, and Radhesh Tholpady will give a special lecture for senior participants.

The day includes a student seminar called "Baalaprapancha", a student poetry session, an acting-song programme and an interaction on child awareness, along with storytelling, Gamaka, group singing and dance. Students from Udupi, Dakshina Kannada and Kasaragod districts are expected to take part.

This year's Alva's Vidyarthisiri Awards go to Ratnamanasa, Ujire, for supporting students; Sri Durga Children's Theatre Group, Kateel, for children's theatre; Nirmala, Surathkal, for children's literature; and Anvesh Ambekallu for student talent.

Vidyarthisiri is part of the five-day Alva's Nudisiri-Virasat festival, which runs from 6 to 10 January.`,
    sources: [
      {
        title: "Udayavani: T S Nagabharana to inaugurate Alva's Vidyarthisiri-2027 literary conference",
        url: "https://udayavani.com/karnataka/moodbidri-t-s-nagabharana-to-inaugurate-alvas-vidyarthisiri-2027-literary-conference-982887?lang=en",
      },
      { title: "Alva's Schools official website", url: "https://alvasschools.com/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "alvas-nudisiri-virasat-2027-registration-open",
    title: "Alva's Nudisiri-Virasat 2027: delegate registration is open",
    summary:
      "The five-day literary and cultural festival returns to Moodubidire from 6 to 10 January. Delegates pay ₹500 for stay and food.",
    category: "Education",
    date: "2026-12-06",
    author: "Mangalore Daily Desk",
    body: `Registration has opened for delegates to Alva's Nudisiri-Virasat 2027, which will be held at the Vidyagiri campus in Moodubidire from 6 to 10 January 2027.

This edition brings together the 17th Alva's Nudisiri and the 31st Alva's Virasat. The theme is "Kannada Manassu, Bhavishyada Kanasu" (Kannada mind, dream of the future), with a focus on young people and on bringing science and technology together with the Kannada language.

Delegates who want accommodation and food for all five days pay a registration fee of ₹500. Registration is on the official site, nudisiri.alvas.org, and details are available on 81477 21532. The festival is open to the public.

The programme includes the three-day Nudisiri literary conference, a two-day green dialogue (Hasiru Samvada), the students' conference Vidyarthisiri on 8 January and the youth conference Yuvasiri on 9 January. Literary critic Narahalli Balasubrahmanya will preside over Nudisiri, and senior journalist Vishweshwar Bhat will inaugurate it.

Every evening from 6 pm to 10 pm, the Virasat stage hosts the cultural programme. It opens on 6 January with a cultural chariot procession and a Ganga Aarti by a troupe from Haridwar. Two artists from classical and folk traditions will receive the Virasat Awards.

There will also be a state-level Scouts and Guides Jamboree, which is expected to draw more than 5,000 participants, and five exhibitions on agriculture, science, food, literature and art.`,
    sources: [
      {
        title: "Udayavani: Alva's Nudisiri-Virasat 2027: Delegate registration begins",
        url: "https://udayavani.com/karnataka/alvas-nudisiri-virasat-2027-delegate-registration-begins-moodubidire-528031?lang=en",
      },
      {
        title: "News Karnataka: Alva's Nudisiri-Virasat to be held in Moodbidri from January 6 to 10",
        url: "https://newskarnataka.com/mangaluru/alvas-nudisiri-virasat-to-be-held-in-moodbidri-from-january-6-to-10/09102026/",
      },
      { title: "Alva's Nudisiri official registration", url: "https://nudisiri.alvas.org/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "alvas-waste-management-knowledge-centre",
    title: "Alva's to set up a waste management knowledge centre in Moodubidire",
    summary:
      "The plan was announced at a Hasiru Samvada programme on turning waste into wealth.",
    category: "Education",
    date: "2026-11-16",
    author: "Mangalore Daily Desk",
    body: `Alva's Education Foundation plans to set up a waste management knowledge centre on its campus in Moodubidire. It also plans a field study trip for students to Indore, which is known across India for its waste management.

The plan was announced at a programme held under Hasiru Samvada, the foundation's green dialogue series. The theme was "Waste to Wealth: Circular Economy for Food, Fuel, Fertiliser and Resource Security".

The main speaker was Sudhir Puloria, director of Nipton Waste Solutions in Indore. He urged people to separate waste at home into four types: wet waste, dry waste, household hazardous waste and sanitary waste.`,
    sources: [
      {
        title: "Udayavani: Alva's Education Foundation to establish waste management knowledge centre in Moodbidri",
        url: "https://udayavani.com/karnataka/alvas-education-foundation-to-establish-waste-management-knowledge-centre-in-moodbidri-303686?lang=en",
      },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "alvas-college-mangalore-university-athletics-24th-title",
    title: "Alva's College wins Mangalore University athletics title for the 24th time",
    summary:
      "Alva's athletes won 58 medals, 38 of them gold, at the 46th inter-college meet.",
    category: "Education",
    date: "2026-11-14",
    author: "Mangalore Daily Desk",
    body: `Alva's College, Moodubidire, has won the overall championship at the 46th Mangalore University Inter-College Men's and Women's Athletics Meet. It is the 24th time the college has taken the title.

The meet was held from 11 to 13 November, organised by Mangalore University with Government First Grade College, Tenkanidiyoor, Udupi.

Alva's athletes won 58 medals, 38 gold and 20 silver, and scored 466 points: 274 in the men's events and 192 in the women's.

Ankit Jogi set two new meet records, in the men's 200m and the men's 4x100m relay. Manish (400m) and Vibha Shankar Kumar (100m) were named best athletes.

Alva's Education Foundation chairman Dr M. Mohan Alva congratulated the team.`,
    sources: [
      {
        title: "Udayavani: 46th Mangalore University Inter-College Athletics: Alva's wins overall championship for the 24th time",
        url: "https://udayavani.com/karnataka/46th-mangalore-university-inter-college-athletics-alvas-wins-overall-championship-for-the-24th-time-140130?lang=en",
      },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "alvas-school-state-under-17-athletics-champions",
    title: "Alva's School are state under-17 athletics champions with 26 medals",
    summary:
      "The school won 11 gold, 8 silver and 7 bronze at the Karnataka state meet, and 12 athletes go on to the national school meet.",
    category: "Education",
    date: "2026-11-05",
    author: "Mangalore Daily Desk",
    body: `Alva's School, Moodubidire, won the overall championship at the Karnataka state athletics meet for under-17 boys and girls, held from 1 to 3 November.

The school's athletes won 26 medals: 11 gold, 8 silver and 7 bronze. They also took the boys' and girls' team awards.

Megha won gold in the 400m and silver in the 800m, and was part of the winning 4x400m relay team. Aditya won gold in the 800m and the 4x400m relay. Tushar won silver in the 800m, Subhash won silver in the 110m hurdles and Rakshita won bronze in the triple jump.

Twelve Alva's athletes have been selected to compete at the national school meet.

The result follows the school's strong showing at the Dakshina Kannada district meet a week earlier, where it won 74 medals.`,
    sources: [
      {
        title: "Karavali Times: Alvas School clinches overall championship with 26 medals at state athletics meet",
        url: "https://karavalitimes.com/alvas-school-clinches-overall-championship-with-26-medals-at-state-athletics-meet/",
      },
      { title: "Alva's Schools official website", url: "https://alvasschools.com/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "alvas-school-district-athletics-74-medals",
    title: "Alva's School wins 74 medals and sets 15 records at district athletics meet",
    summary:
      "Alva's took the under-14 boys' and the under-17 boys' and girls' team titles at the Dakshina Kannada meet.",
    category: "Education",
    date: "2026-10-29",
    author: "Mangalore Daily Desk",
    body: `Athletes from Alva's School, Moodubidire, won 74 medals at the Dakshina Kannada district-level athletics meet for under-14 and under-17 boys and girls: 35 gold, 31 silver and 8 bronze.

They also set 15 new meet records and won three team championships: under-14 boys, under-17 boys and under-17 girls.

The record-setters included Aditya, Subhash, Aman, Tushar, Megha, Samiksha, Poorvi, Anushree P. S., Sujatha and Mokshith.

The meet was organised by the Dakshina Kannada Zilla Panchayat, the DDPI office in Mangaluru, the BEO office in Bantwal and Thumbay English Medium School.

Alva's Education Foundation chairman Dr M. Mohan Alva congratulated the winners. Several of the same athletes went on to win medals for the school at the state meet in early November.`,
    sources: [
      {
        title: "Udayavani: Alva's shines with 74 medals and 15 meet records in district-level athletics",
        url: "https://udayavani.com/karnataka/alvas-school-dominates-dakshina-kannada-district-athletics-74-medals-15-records-377687?lang=en",
      },
      { title: "Alva's Schools official website", url: "https://alvasschools.com/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ],
  },
  {
    slug: "alvas-education-foundation-moodubidire-guide",
    title: "Alva's Education Foundation: a guide to the Moodubidire campus",
    summary:
      "From schools to engineering and health sciences, here is what the Alva's campus at Vidyagiri offers students.",
    category: "Education",
    date: "2026-10-19",
    author: "Mangalore Daily Desk",
    body: `Alva's Education Foundation runs one of the best-known education campuses in Dakshina Kannada. Its main campus is at Vidyagiri in Moodubidire, about 35 km from Mangalore city. The foundation is chaired by Dr. M. Mohan Alva.

Students can study at every level on the campus. There are schools (Alva's Schools and Alva's Central School), Alva's Pre-University College, Alva's Degree College, and postgraduate and research programmes, including an MBA.

For professional courses, the foundation runs Alva's Institute of Engineering and Technology at Mijar, Alva's College of Education and Alva's College of Physical Education. Its official website also lists Alva's College of Agriculture and Food Technology.

The foundation also has a group of health science colleges, covering Ayurveda, Homoeopathy, Nursing, Physiotherapy, Naturopathy and Yogic Sciences, Pharmacy, Hospital Administration and Medical Laboratory Technology.

Alva's is also known for its cultural events. Alva's Virasat and Alva's Nudisiri are celebrations held by the foundation that draw visitors from across Karnataka.

For admissions and course details, contact the foundation at info@alvas.org or 08258-238104, or visit alvas.org.`,
    sources: [
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ]
  },
  {
    slug: "alvas-schools-and-pu-college-moodubidire",
    title: "Alva's schools and PU college: studying in Moodubidire",
    summary:
      "Alva's Schools, Alva's Central School and Alva's Pre-University College take students from their early years through to Class 12.",
    category: "Education",
    date: "2026-10-19",
    author: "Mangalore Daily Desk",
    body: `Alva's Education Foundation runs two schools on its Vidyagiri campus in Moodubidire: Alva's Schools and Alva's Central School.

After Class 10, students can continue at Alva's Pre-University College on the same campus, and then move on to Alva's Degree College or one of the foundation's professional colleges.

Studying on one campus from school to degree is a big reason families from across Dakshina Kannada and beyond choose Alva's.

Alva's also has a College of Education, which trains future teachers, and a College of Physical Education.

Admission rules, fees and syllabus details change from year to year. For the latest information, contact the foundation at info@alvas.org or 08258-238104, or visit alvas.org.`,
    sources: [
      { title: "Alva's Schools official website", url: "https://alvasschools.com/" },
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ]
  },
  {
    slug: "alvas-health-science-colleges-moodubidire",
    title: "Alva's health science colleges: Ayurveda, Homoeopathy, Nursing and more",
    summary:
      "Alva's runs a group of health science colleges in Moodubidire. Here is what each one teaches.",
    category: "Education",
    date: "2026-10-19",
    author: "Mangalore Daily Desk",
    body: `Alva's Education Foundation in Moodubidire runs several colleges for students who want to work in healthcare.

Alva's Ayurveda Medical College offers undergraduate and postgraduate courses in Ayurveda. College listings give 1996 as its founding year and show it affiliated with Rajiv Gandhi University of Health Sciences (RGUHS), Karnataka.

Alva's Homoeopathic Medical College offers the BHMS degree, a five-and-a-half-year course that includes an internship.

Alva's College of Physiotherapy and Research Center offers the Bachelor of Physiotherapy (BPT). Alva's College of Naturopathy and Yogic Sciences offers the BNYS degree.

The foundation also runs Alva's College of Nursing, Alva's College of Pharmacy, Alva's College of Hospital Administration, and Alva's College of Medical Laboratory Technology and Research Centre.

Admission to undergraduate Ayurveda and Homoeopathy courses in India is through the NEET exam. Seats, fees and eligibility change each year, so check with the college before applying: info@alvas.org, 08258-238104, or alvas.org.`,
    sources: [
      { title: "Alva's Education Foundation official website", url: "https://alvas.org/" },
    ]
  },
  {
    slug: "monsoon-dakshina-kannada-what-to-expect",
    title: "Monsoon in Dakshina Kannada: what to expect and how to stay safe",
    summary:
      "The southwest monsoon brings some of Karnataka's heaviest rain to the coast. Here is what changes in Mangaluru from June to September.",
    category: "Weather",
    date: "2026-10-18",
    author: "Mangalore Daily Desk",
    body: `The southwest monsoon usually reaches the Karnataka coast in early June and stays until about September. Dakshina Kannada is one of the wettest districts in the state, and July is normally the heaviest month.

The India Meteorological Department (IMD) issues colour-coded alerts for the district. Green means no warning, yellow means be aware, orange means be prepared, and red means take action. On red alert days the district administration often declares a holiday for schools and colleges.

The sea is rough during the monsoon. Lifeguards put up red flags at beaches such as Panambur, Tannirbhavi and Someshwara, and visitors are asked to stay out of the water. Every year there are drownings along the coast, so take these warnings seriously.

Fishing also stops. Under the Karnataka Coastal Fishing (Regulation) Act, mechanised boats and boats with engines over 10 HP cannot fish from June 1 to July 31. This 61-day break protects fish during breeding season. Small traditional boats can still go out, and the full fishing season reopens on August 1.

At home, clear drains before the rains begin, keep a torch and charged power bank ready for power cuts, and avoid driving through flooded underpasses. Low-lying areas of the city can flood quickly during a heavy spell.`,
  },
  {
    slug: "getting-around-mangaluru-buses-trains-airport",
    title: "Getting around Mangaluru: buses, trains and the airport",
    summary:
      "From the city's private buses to Konkan Railway trains and flights from Bajpe, here is how to travel in and out of Mangaluru.",
    category: "City",
    date: "2026-10-17",
    author: "Mangalore Daily Desk",
    body: `Mangaluru's city buses are a big part of daily life. Most of them are run by private operators, and they connect the city centre at Hampankatta and the State Bank bus stand with almost every neighbourhood. Buses are frequent, cheap and show their route numbers and destinations on the front.

For longer journeys, KSRTC buses leave from the central bus stand at Bejai and run to Bengaluru, Mysuru, Udupi, Kundapura and many other towns. Several private operators also run overnight sleeper buses to Bengaluru.

The city has two main railway stations: Mangaluru Central, close to the city centre, and Mangaluru Junction at Padil. Trains run south towards Kerala and Chennai, east towards Bengaluru, and north along the scenic Konkan Railway route to Goa and Mumbai.

Mangaluru International Airport is at Bajpe, about 15 km north of the city centre. It has direct flights to major Indian cities and to several destinations in the Gulf, which is important for the many families in the region with relatives working in the Middle East.

Auto-rickshaws and app-based cabs are easy to find across the city. Agree on the fare before starting, or ask the driver to use the meter.`,
  },
  {
    slug: "beaches-of-mangaluru-guide",
    title: "Beaches of Mangaluru: Panambur, Tannirbhavi, Someshwara and Surathkal",
    summary:
      "Mangaluru has a beach for every mood, from busy Panambur to quiet Tannirbhavi. Here is a quick guide to the best-known ones.",
    category: "Travel",
    date: "2026-10-16",
    author: "Mangalore Daily Desk",
    body: `Mangaluru sits between the Arabian Sea and the Western Ghats, and its coastline is lined with beaches that are easy to reach from the city.

Panambur Beach, next to New Mangalore Port, is the most popular. It is wide and well kept, has lifeguards and food stalls, and is a favourite place for families in the evenings. It has also hosted kite festivals and beach events over the years.

Tannirbhavi Beach is quieter and cleaner, with a long stretch of sand and a tree park nearby. A fun way to get there is by the small ferry across the Gurupura river from Sultan Battery, a watchtower built in the time of Tipu Sultan.

Someshwara Beach, south of the city near Ullal, is known for its large black rocks, called Rudra Paade, and the old Someshwara temple beside the sea. The currents here can be strong, so it is better for walking than swimming.

Surathkal Beach, in the north of the city, has a lighthouse that you can see from far along the shore. It is close to the NITK campus and is a good spot to watch the sunset.

Whichever beach you visit, follow the lifeguards' instructions and stay out of the water when red flags are up, especially during the monsoon.`,
  },
  {
    slug: "mangalore-university-konaje-guide",
    title: "Mangalore University: a guide to the Mangalagangothri campus",
    summary:
      "Founded in 1980, Mangalore University at Konaje is the main state university for the region's degree and postgraduate students.",
    category: "Education",
    date: "2026-10-15",
    author: "Mangalore Daily Desk",
    body: `Mangalore University was set up in 1980. Its main campus, called Mangalagangothri, is at Konaje, about 20 km from the city centre, on a green hilltop near the Kerala border.

The university runs postgraduate departments on its own campus in subjects across the arts, sciences, commerce and management. Many undergraduate colleges in the region are affiliated to it, so it conducts exams and awards degrees for a large number of students who never study at Konaje itself.

For students, the main things to know are the admission calendar and the exam timetable. Both are published on the university's official website, and dates can change from year to year, so check there rather than relying on word of mouth.

The university also has hostels, a library and sports facilities on campus, and runs research programmes leading to PhD degrees.

If you are choosing a degree college in Dakshina Kannada, check whether it is affiliated to Mangalore University or is an autonomous college, because this affects the syllabus and how exams are run.`,
  },
  {
    slug: "nitk-surathkal-guide",
    title: "NITK Surathkal: one of India's leading engineering institutes",
    summary:
      "The National Institute of Technology Karnataka sits beside the sea at Surathkal. Here is how it started and how students get in.",
    category: "Education",
    date: "2026-10-14",
    author: "Mangalore Daily Desk",
    body: `The National Institute of Technology Karnataka (NITK) is in Surathkal, in the north of Mangaluru. Its campus runs right down to the sea, which makes it one of the most striking college campuses in India.

NITK began in 1960 as Karnataka Regional Engineering College (KREC). In 2002 it became a National Institute of Technology, and it is now an Institute of National Importance funded by the central government.

The institute offers undergraduate (B.Tech) courses in most branches of engineering, along with postgraduate and PhD programmes. It is regularly ranked among the top engineering institutes in the country.

Students get into the B.Tech programmes through the JEE Main exam. Seats are allotted through JoSAA counselling, which handles admissions to all the NITs, IITs and several other national institutes.

For students in Dakshina Kannada, NITK is a top choice close to home. For the latest admission rules, cut-offs and fees, check the official NITK and JoSAA websites, since these change every year.`,
  },
  {
    slug: "how-mangaluru-city-corporation-works",
    title: "How Mangaluru City Corporation works",
    summary:
      "Sixty wards, a council of corporators and a mayor elected every year. Here is how the city's local government is run.",
    category: "Politics",
    date: "2026-10-13",
    author: "Mangalore Daily Desk",
    body: `Mangaluru City Corporation (MCC) is the local government for the city. It looks after everyday services such as roads, streetlights, drinking water, drains, waste collection and property tax.

The city is divided into 60 wards. Every five years, voters in each ward elect a corporator to represent them on the council.

The council then elects a mayor and a deputy mayor from among its members. In Karnataka, the mayor's term is one year, so the city usually gets a new mayor every year during the council's five-year term. The posts are reserved by rotation for different groups, such as women or Scheduled Castes.

Day-to-day administration is handled by a commissioner, who is a government officer rather than an elected member. Standing committees of corporators look after areas such as finance, public works and health.

If you have a problem with a road, a streetlight or garbage collection in your area, your ward corporator is the first person to contact. You can also raise complaints directly with the corporation through its offices or helpline.`,
  },
  {
    slug: "dakshina-kannada-constituencies-explained",
    title: "Dakshina Kannada's seats: one Lok Sabha and eight Assembly constituencies",
    summary:
      "Who represents you depends on where you live. Here is how Dakshina Kannada is divided for state and national elections.",
    category: "Politics",
    date: "2026-10-12",
    author: "Mangalore Daily Desk",
    body: `Dakshina Kannada district is divided into eight Assembly constituencies, each of which elects one MLA to the Karnataka Legislative Assembly in Bengaluru.

The eight constituencies are Mangaluru City North, Mangaluru City South, Mangaluru (also called Ullal), Moodbidri, Bantwal, Belthangady, Puttur and Sullia. Sullia is reserved for Scheduled Caste candidates.

For national elections, the district forms the Dakshina Kannada Lok Sabha constituency, which elects one MP to Parliament in New Delhi.

Assembly elections in Karnataka are held every five years, as are Lok Sabha elections. City corporation and village panchayat elections are held separately, so in a five-year period voters in the district may go to the polls several times.

To check which constituency you belong to, or to make sure your name is on the voter list, use the Election Commission of India's voter services portal or contact your local electoral office.`,
  },
  {
    slug: "yakshagana-coastal-karnataka-theatre",
    title: "Yakshagana: the all-night theatre of coastal Karnataka",
    summary:
      "Drums, bright costumes and stories from the epics. Yakshagana is the best-known art form of Tulu Nadu.",
    category: "Culture",
    date: "2026-10-11",
    author: "Mangalore Daily Desk",
    body: `Yakshagana is a traditional theatre form from coastal Karnataka that mixes dance, music, dialogue and dramatic costumes. Its stories usually come from the Ramayana, the Mahabharata and the Puranas.

A performance is led by the Bhagavata, a singer who narrates the story and sets the pace. He is backed by musicians playing the chende and maddale drums and cymbals. The actors dance to the music and speak their lines on the spot, so no two shows are exactly the same.

The costumes are one of the most memorable parts. Actors wear tall, glittering headdresses, heavy jewellery and bold face paint. Kings, demons and heroes each have their own style, so the audience can recognise them at a glance.

Dakshina Kannada mainly follows the Tenkutittu (southern) style. Professional troupes, called melas, often linked to temples, travel from village to village during the season, which runs roughly from November to May. Traditional shows start at night and continue until dawn.

Today you can also see shorter Yakshagana shows in cities, at colleges and at cultural festivals, and many young people learn it at Yakshagana schools across the region.`,
  },
  {
    slug: "mangaluru-dasara-kudroli-guide",
    title: "Mangaluru Dasara at Kudroli: idols, tableaux and lights",
    summary:
      "The Kudroli Gokarnanatha temple hosts one of Karnataka's biggest Dasara celebrations. Here is what to expect.",
    category: "Culture",
    date: "2026-10-10",
    author: "Mangalore Daily Desk",
    body: `Mangaluru Dasara, also called Kudla Dasara, is centred on the Sri Gokarnanatha Kshetra at Kudroli. The temple was built in 1912 and consecrated by the social reformer Sree Narayana Guru.

During the nine days of Navaratri, the temple installs large, colourful idols of the Navadurgas (the nine forms of the goddess Durga), along with Sharada Mata and Maha Ganapati. Thousands of people visit every day to see them and take part in the pujas.

The city is decorated with lights for the festival, and the streets around Kudroli are packed with stalls and visitors in the evenings.

The highlight is the grand procession at the end of the festival. The idols are carried through the main roads of Mangaluru with tableaux, music and dance groups before they are immersed. The procession goes on late into the night and draws huge crowds.

Navaratri is also when you will see Pili Vesha, the tiger dance of coastal Karnataka. Groups of performers paint their bodies with tiger stripes and dance through the streets to the beat of drums.

If you are going, use public transport if you can, as parking near Kudroli is very limited during the festival.`,
  },
];

export function getSection(slug: string) {
  return sections.find((section) => section.slug === slug);
}

export function getNewsByCategory(name: string) {
  return getAllNews().filter(
    (post) => post.category.toLowerCase() === name.toLowerCase(),
  );
}

export function getAllNews() {
  return [...news].sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsBySlug(slug: string) {
  return news.find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function readingTime(body: string) {
  const words = body.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
