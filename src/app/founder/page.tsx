import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const PUBLICATIONS = [
  { label: "Industrial Minister Rikhab Chand Dhariwal", url: "http://social-onlooker.rtmonline.in" },
  { label: "Because We Are Women?", url: "https://www.journalijar.com/uploads/2016/11/685_IJAR-13821.pdf" },
  { label: "Is the Girl Child a Curse for Parents?", url: "https://www.irjmrs.com/paper/86/is-girl-child-curse-for-parentsvv" },
  { label: "Temple – No Bars Whether Men or Women", url: "http://ijmc.rtmonline.in" },
  { label: "Modern Women: Self-Guarding Herself", url: "https://www.worldwidejournals.com/indian-journal-of-applied-research" },
  { label: "Female: The Change Agent", url: "http://dx.doi.org/10.21474/IJAR01/8943" },
  { label: "Is Women's Voice Remain Faint in Politics?", url: "https://www.worldwidejournals.com/indian-journal-of-applied-research-(IJAR)/article/is-women-s-voice-remain-faint-in-politics/MTgwMDk=/" },
  { label: "Elders – Be a Boon", url: "https://www.researchgate.net/publication/371911378_Role_and_importance_of_UQBNOrnQlzo3ftqm0Jj5Sf9zEHlPApapd-rWsAHREzkweiTw" },
  { label: "COVID-19: Ushering Hope Among Horror", url: "https://www.researchgate.net/publication/371911378_Role_and_importance_of_UQBNOrnQlzo3ftqm0Jj5Sf9zEHlPApapd-rWsAHREzkweiTw" },
  { label: "Ancient Banking and Currency", url: "https://www.worldwidejournals.com/international-journal-of-scientific-research-(IJSR)/recent_issues_pdf/2021/September/ancient-india-banking-and-currency_September_2021_6615003204_1733793.pdf" },
  { label: "From War Zones to People's Homes", url: "https://www.worldwidejournals.com/international-journal-of-scientific-research-(IJSR)/issuess.php?m=September&y=2021&id=122" },
  { label: "Food, Freedom and Health in Jainism", url: "https://www.worldwidejournals.com/global-journal-for-research-analysis-GJRA/recent_issues_pdf/2021/December/food-freedom-and-health-in-jainism_December_2021_1031407916_8706994.pdf" },
  { label: "Yoga and Dhyana in Jainism", url: "https://www.worldwidejournals.com/international-journal-of-scientific-research-(IJSR)/article/yoga-and-dhyana-in-jainism/NDA3Njk=/" },
  { label: "Kalpavriksha: The Theory", url: "https://www.vidyawarta.com/02/wp-content/uploads/2022/05/Vidyawarta_42.09.pdf" },
  { label: "Mask – Pandemic Control in Jainism", url: "https://www.appleacademicpress.com/event-tourism-and-sustainable-community-development-advances-effects-and-implications/9781774912416" },
  { label: "The Female: A Silver Lining in Jainism", url: "https://www.journalijar.com/article/43802/the-female-silver-lining-in-jainism/" },
  { label: "Influence of Jainism in Rajasthan", url: "https://www.worldwidejournals.com/global-journal-for-research-analysis-GJRA/recent_issues_pdf/2023/March/influence-of-jainism-in-rajasthan_March_2023_3747160597_4305418.pdf" }
];

export default function FounderPage() {
  return (
    <>
      {/* Hero Header Banner */}
      <section className="relative flex items-center justify-center bg-gradient-to-br from-brand-orange-pale to-[#FFFBF5] py-[50px] px-5 overflow-hidden">
        <Link href="/" className="absolute top-[100px] left-8 z-10 flex items-center gap-2 text-brand-muted hover:text-brand-orange font-semibold transition-colors duration-300">
          <span>&larr;</span> Back to Home
        </Link>
        
        <div className="container flex flex-col items-center text-center z-10">
          <div className="inline-flex items-center gap-2 bg-[#FFF3E8] border border-[#FDE8D0] text-brand-orange text-xs font-bold tracking-widest uppercase py-1 px-4 rounded-full mb-3 animate-fade-in">
            The Face Behind the Journey
          </div>
          <Image
            src="/images/team/team-02.jpeg"
            alt="Dr. Ekta Dhariwal"
            width={110}
            height={110}
            className="rounded-full object-cover border-4 border-white shadow-xl mb-3"
            priority
          />
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-brand-dark mb-1">
            Dr. Ekta Dhariwal
          </h1>
          <p className="text-brand-orange font-semibold text-sm">
            Founder & President, Aksham Kalyan Sansthan
          </p>
        </div>
      </section>

      {/* Message from Founder Section */}
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-center font-heading text-2xl font-bold text-brand-dark mb-6">
              Message from Our Founder
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delayClass="delay-100">
            <blockquote className="bg-white border-l-4 border-brand-orange py-8 px-10 rounded-xl shadow-md text-brand-dark italic text-lg leading-relaxed font-heading">
              &ldquo;When we began this journey, our vision was simple — to reach those often overlooked and bring hope where it is needed most. Every school kit we distribute, every health camp we organize, and every tree we plant is a small yet meaningful step toward building a more compassionate and inclusive society. Together, we are not just an organization; we are a collective effort for positive change.&rdquo;
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* Academic Work Section */}
      <section className="py-16 bg-brand-orange-pale">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <ScrollReveal variant="reveal-left" className="md:w-80 flex-shrink-0">
              <div className="w-13 h-13 rounded-xl bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white flex items-center justify-center text-xl shadow-lg mb-1">
                <i className="fas fa-graduation-cap" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-brand-dark mb-1">
                Academic Work
              </h2>
              <p className="text-xs uppercase tracking-widest text-brand-orange font-bold">
                Lifelong Learning
              </p>
            </ScrollReveal>

            <ScrollReveal variant="reveal-right" className="md:flex-1">
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                <strong>Dr. Ekta Dhariwal</strong>, born in 1973, opened her eyes in the historic city of the magnificent marble monument, the Taj Mahal. Growing up in such a culturally rich and historically vibrant environment nurtured her deep sensitivity toward history and heritage from an early age. From her formative years, she developed a keen awareness of the social realities surrounding women. She realized that women often remain under the protection and vigilant supervision of their male counterparts in order to ensure their safety. Since adolescence, she has possessed a strong instinct to engage with the evolving social and academic transformations of society, moving forward in harmony with the changing times.
              </p>
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                Her passion, intellectual insight, and thought-provoking vision motivated her to continuously cultivate and refine her own abilities. Although her strategic thinking and progressive work culture were occasionally overshadowed by the political environment of her high-profile in-laws' family, her determination and foresight enabled her to pursue knowledge with renewed zeal and intellectual vigor.
              </p>
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                Demonstrating remarkable perseverance, she chose the discipline of History and completed her post-graduation from the University of Kota in 2014, after an interval of twenty-two years following her marriage. This achievement stands as a testament to her commitment to lifelong learning and academic excellence.
              </p>
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                She subsequently earned her Doctor of Philosophy (Ph.D.) from Career Point University in 2018. Her research work, titled <strong>"Celebrating Womanism in Rajasthan,"</strong> analysed the problems faced by women in Rajasthan and explored possible solutions within the socio-cultural framework of the region.
              </p>
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                Her academic interests further expanded into History, Archaeology, and Manuscript Studies. Continuing her scholarly pursuits, she completed her Doctor of Literature (D.Litt.) in Jain Studies, focusing on Rajasthan. Her research work, titled "Infinite Aura of Jainism in Rajasthan (11th to 20th Century A.D.)", highlights the distinctive features of Jain-centric society, enriched by mythological traditions and complex social structures.
              </p>
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                Expanding her academic contributions into creative and historical documentation, Dr. Dhariwal presented a documentary film on the life and achievements of <strong>Late Shri Rikhab Chand Dhariwal</strong>, a distinguished freedom fighter and later an Industrial minister in the Government of Rajasthan. This documentary represents her first endeavour in historical visual documentation.
              </p>
              <p className="text-brand-body text-justify leading-relaxed">
                In recognition of her academic contributions, she was appointed as a Member of the Board of Management at the University of Kota in 2021. She also contributed significantly to the establishment of a Jain Research Centre at the University. Furthermore, she serves on the Advisory Committee of the Divisional Library, Kota, and frequently delivers motivational lectures across Rajasthan.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Publications / Research Grid Component */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <ScrollReveal variant="reveal-left" className="md:w-80 flex-shrink-0">
              <div className="w-13 h-13 rounded-xl bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white flex items-center justify-center text-xl shadow-lg mb-1">
                <i className="fas fa-microscope" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-brand-dark mb-1">
                Research Experience
              </h2>
              <p className="text-xs uppercase tracking-widest text-brand-orange font-bold">
                Scholarly Excellence
              </p>
            </ScrollReveal>

            <ScrollReveal variant="reveal-right" className="md:flex-1">
              <p className="text-brand-body text-justify leading-relaxed mb-6">
                Dr. Ekta Dhariwal is an accomplished scholar whose deep commitment to research has resulted in the publication of numerous papers in journals of national and international repute. She has undertaken a comprehensive questionnaire-based research study addressing the grievances of nearly 1,000 girls across various states of India, reflecting her dedication to examining contemporary social challenges and advocating for women's voices.
              </p>
              
              <div className="mb-8">
                <p className="text-brand-body text-justify leading-relaxed mb-6">
                  Her published research includes an extensive and profound collection of works addressing critical themes across feminism, social reforms, ancient history, Jainism, health, and more. Some of her prominent research papers include:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {PUBLICATIONS.map((pub, index) => (
                    <a
                      key={index}
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 p-3 rounded-lg border border-gray-100 bg-white hover:border-brand-orange hover:shadow-md transition-all duration-300"
                    >
                      <i className="fas fa-external-link-alt text-brand-orange mt-1 opacity-60 group-hover:opacity-100 transition-opacity text-sm"></i>
                      <span className="text-brand-body font-medium text-[0.95rem] leading-snug group-hover:text-brand-orange-dark transition-colors">
                        {pub.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <p className="text-brand-body text-justify leading-relaxed mb-5">
                Through extensive visits to archaeological sites, Dr. Dhariwal authored the reference work <strong>"An Indian Blueprint - Stone Age Art"</strong>, focusing on rare cave art traditions in Bundi Rajasthan. Another significant scholarly contribution is her book <strong>"Lineage Light (L2)"</strong>, an English translation of the manuscript <strong>"Vansh Prakash"</strong>, originally composed in Dingal script by Pandit Ganga Sahaya of Bundi, Rajasthan. She has also prepared an abridged edition of William Orpen's <strong>"The Outline of Art."</strong> In addition, Dr. Dhariwal has served as the editor of the academic volume <strong>"Event Tourism and Sustainable Community Development."</strong>
              </p>
              <p className="text-brand-body text-justify leading-relaxed">
                She has presented her research at several national and international conferences, webinars, and has been honoured with multiple awards in recognition of her scholarly intellect.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Leadership & Managerial Experience */}
      <section className="py-16 bg-brand-orange-pale">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-80 flex-shrink-0">
              <ScrollReveal variant="reveal-left">
                <div className="w-13 h-13 rounded-xl bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white flex items-center justify-center text-xl shadow-lg mb-12">
                  <i className="fas fa-users-cog" />
                </div>
                <h2 className="font-heading text-3xl font-bold text-brand-dark mb-1">
                  Leadership & Managerial Experience
                </h2>
              </ScrollReveal>
              <ScrollReveal variant="reveal-left" delayClass="delay-100">
                <div className="w-13 h-13 rounded-xl bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white flex items-center justify-center text-xl shadow-lg mt-44 mb-1">
                  <i className="fas fa-globe-americas" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-brand-dark mb-1">
                  Global Contribution
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal variant="reveal-right" className="md:flex-1">
              <h3 className="font-heading text-xl font-bold text-brand-orange mb-3">
                Institutional Growth & Governance
              </h3>
              <p className="text-brand-body text-justify leading-relaxed mb-10">
                Dr. Ekta Dhariwal has been serving as a Trustee of Arihant College of Nursing, Kota since 2013. Through her leadership and vision, the institution has witnessed significant development, including the introduction of several modern facilities aimed at improving academic and healthcare training standards. As a committed social worker, she successfully handled challenging situations, ensuring institutional processes remained peaceful and free from political influence. She is also actively associated with the Rajasthan Medical Relief Society (RMRS) at J.K. Loan Hospital, Kota, contributing to the effective administration and public healthcare initiatives of the institution.
              </p>
              
              <h3 className="font-heading text-xl font-bold text-brand-orange mb-3">
                Expanding Horizons
              </h3>
              <p className="text-brand-body text-justify leading-relaxed">
                Through her NGO, Aksham Kalyan Sansthan, Dr. Dhariwal has collaborated with the Government Divisional Library, Kota, to work for the welfare and inclusion of the LGBTQ+ community. This progressive initiative has been supported by the International Network of Emerging Library Innovators (INELI) India and the Bill & Melinda Gates Foundation (BMGF), proving the global resonance of her local efforts.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Social Leadership & Philanthropy */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <ScrollReveal variant="reveal-left" className="md:w-80 flex-shrink-0">
              <div className="w-13 h-13 rounded-xl bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white flex items-center justify-center text-xl shadow-lg mb-1">
                <i className="fas fa-hands-helping" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-brand-dark mb-1">
                Social Leadership & Philanthropy
              </h2>
              <p className="text-xs uppercase tracking-widest text-brand-orange font-bold">
                Driving Compassion
              </p>
            </ScrollReveal>

            <ScrollReveal variant="reveal-right" className="md:flex-1">
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                Dr. Ekta Dhariwal is the Founder and President of the NGO "Aksham Kalyan Sansthan," focusing on women, specially abled individuals, and marginalized sections. Under her leadership, the NGO emerged as a strong platform for social justice, especially during the COVID-19 pandemic. On average, the organization distributes sanitary napkins to nearly 2,500 girls every month, promoting menstrual health awareness. 
              </p>
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                She has organized various medical camps, blood donation drives, free medical check-ups, and the distribution of medicines. As a remarkable achievement, the NGO organized an eye donation awareness camp, collecting 1,180 eye-donation pledge forms in a single day. To strengthen economic independence, she has also helped generate employment opportunities for needy individuals.
              </p>
              <p className="text-brand-body text-justify leading-relaxed">
                The NGO promotes environmental awareness by organizing vast tree plantation drives and placing drinking water pots for birds. In addition, it extends financial support for the marriage of underprivileged girls, ensuring a dignified start to their new lives.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Promotion of Sports & Youth Development */}
      <section className="py-16 bg-brand-orange-pale">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <ScrollReveal variant="reveal-left" className="md:w-80 flex-shrink-0">
              <div className="w-13 h-13 rounded-xl bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white flex items-center justify-center text-xl shadow-lg mb-1">
                <i className="fas fa-running" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-brand-dark mb-1">
                Promotion of Sports & Youth Development
              </h2>
              <p className="text-xs uppercase tracking-widest text-brand-orange font-bold">
                Nurturing Talent
              </p>
            </ScrollReveal>

            <ScrollReveal variant="reveal-right" className="md:flex-1">
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                Dr. Ekta Dhariwal's multidisciplinary and collaborative vision has also been reflected in her contributions to the field of sports and youth development. As the <strong>first female Sports Chairperson</strong> of the University of Kota, she has played a significant role in encouraging sporting excellence. Under her guidance, the University's boys' Kabaddi team won the <strong>Gold Medal</strong> at the National University Tournament, bringing pride to the institution. Her efforts contributed to the development of vital sports infrastructure, including an international standard 400-meter running track.
              </p>
              <p className="text-brand-body text-justify leading-relaxed mb-5">
                Through her extensive international exposure, navigating several advanced European countries over two decades, she gained valuable insights that helped shape her vision for modern sports facilities and advanced training environments in India.
              </p>
              <p className="text-brand-body text-justify leading-relaxed">
                Dr. Dhariwal has also founded another NGO, the <strong>"Dhariwal Sports Society"</strong>, with the aim of promoting sportsmanship and encouraging youth participation in sports. The society has organized charity cricket tournaments for marginalized sections of society. The first tournament was held in 2021, followed by another in 2022, each attracting around <strong>1,100 players</strong> and fostering a strong sense of unity and fraternity among participants. By establishing a modern sports training academy, she ensures regular coaching for young boys and girls, nurturing raw talent and weaving a healthy sporting culture into the fabric of the community.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Personal Gallery Teaser */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <ScrollReveal>
              <div className="text-sm font-bold uppercase tracking-widest text-brand-orange mb-3">Snapshots of a Journey</div>
              <h2 className="font-heading text-4xl font-bold text-brand-dark">Founder's Personal Gallery</h2>
              <div className="w-20 h-1 bg-brand-orange mx-auto mt-6 rounded-full opacity-60"></div>
            </ScrollReveal>
          </div>
          
          {/* Uniform-Height Collage Grid */}
          <ScrollReveal>
            <div className="flex flex-col md:flex-row gap-4 mb-16" style={{ height: "580px", alignItems: "stretch" }}>
              {/* Column 1 */}
              <div style={{ flex: "0 0 35%", overflow: "hidden" }} className="shadow-md hover:shadow-2xl transition-all duration-700 group cursor-pointer">
                <img
                  src="/images/specially-abled/specially-abled-03.jpeg"
                  alt="Event Tourism Book"
                  className="transition-transform duration-1000 group-hover:scale-110 w-full h-full object-cover"
                />
              </div>

              {/* Column 2 */}
              <div style={{ flex: "0 0 35%", display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ flex: 1, overflow: "hidden" }} className="shadow-md hover:shadow-2xl transition-all duration-700 group cursor-pointer">
                  <img
                    src="/images/specially-abled/specially-abled-05.jpeg"
                    alt="University Ceremony"
                    className="transition-transform duration-1000 group-hover:scale-110 w-full h-full object-cover"
                  />
                </div>
                <div style={{ flex: 1, overflow: "hidden" }} className="shadow-md hover:shadow-2xl transition-all duration-700 group cursor-pointer">
                  <img
                    src="/images/specially-abled/specially-abled-06.jpeg"
                    alt="Convocation Ceremony Stage"
                    className="transition-transform duration-1000 group-hover:scale-110 w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Column 3 */}
              <div style={{ flex: "0 0 30%", display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ flex: 1, overflow: "hidden" }} className="shadow-md hover:shadow-2xl transition-all duration-700 group cursor-pointer">
                  <img
                    src="/images/specially-abled/specially-abled-01.jpeg"
                    alt="Celebrating Womanism Book"
                    className="transition-transform duration-1000 group-hover:scale-110 w-full h-full object-cover"
                  />
                </div>
                <div style={{ flex: 1, overflow: "hidden" }} className="shadow-md hover:shadow-2xl transition-all duration-700 group cursor-pointer">
                  <img
                    src="/images/specially-abled/specially-abled-04.jpeg"
                    alt="Stone Age Art Book"
                    className="transition-transform duration-1000 group-hover:scale-110 w-full h-full object-cover"
                  />
                </div>
                <div style={{ flex: 1, overflow: "hidden" }} className="shadow-md hover:shadow-2xl transition-all duration-700 group cursor-pointer">
                  <img
                    src="/images/specially-abled/specially-abled-02.jpeg"
                    alt="The Outline of Art Book"
                    className="transition-transform duration-1000 group-hover:scale-110 w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal className="text-center">
            <Link href="/founder/personal-gallery" className="btn-solid inline-flex items-center gap-3 group px-10 py-4 text-lg">
              Explore Full Gallery 
              <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform duration-300"></i>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white pb-[100px]">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <div className="pt-16 border-t border-orange-200 text-center">
              <p className="text-xl font-heading text-brand-dark italic mb-8 max-w-3xl mx-auto">
                "Dr. Ekta Dhariwal's work reflects her deep commitment to holistic social development. Her vision is not only to promote academic excellence but also to build a healthier, more empowered, and socially responsible community."
              </p>
              <Link href="/#involved" className="btn-solid inline-flex items-center gap-2">
                Join Her Mission <i className="fas fa-heart"></i>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
