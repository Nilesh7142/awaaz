import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './BillDetailsScreen.css';

// Complete bill data synced with HomeScreen newsData
const billsData = {
  1: {
    id: 1,
    title: 'National Education Policy Amendment 2025',
    category: 'Education',
    date: '2025-01-15',
    summary: 'Proposed amendments to the National Education Policy focusing on digital literacy, vocational training, and inclusive education reforms.',
    description: `The proposed amendment to the National Education Policy 2025 aims to revolutionize the educational landscape of India by introducing several key changes:

Key Points:
• Digital Learning Infrastructure: Investment of ₹50,000 crores for digital classrooms in all government schools
• Teacher Training: Mandatory annual training programs for all teachers with updated curriculum
• Inclusive Education: Special provisions for differently-abled students and marginalized communities
• Curriculum Modernization: Introduction of AI, coding, and financial literacy from Class 6
• Regional Language Support: All digital content to be available in 22 scheduled languages

Expected Impact:
The bill is expected to benefit over 25 crore students across the country. It aims to reduce dropout rates by 30% and improve learning outcomes significantly.`,
    source: 'Ministry of Education, Government of India',
    sourceLink: 'https://education.gov.in',
    votes: { yes: 125000, no: 45000, neutral: 30000 }
  },
  2: {
    id: 2,
    title: 'Digital Privacy Protection Bill 2025',
    category: 'Technology',
    date: '2025-01-12',
    summary: 'Comprehensive legislation for protecting citizen data privacy in the digital age.',
    description: `The Digital Privacy Protection Bill 2025 addresses the growing concerns about data privacy:

Key Provisions:
• Consent Framework: Companies must obtain explicit consent before collecting personal data
• Right to Erasure: Citizens can request deletion of their data from any platform
• Data Portability: Users can transfer their data between service providers
• Breach Notification: Mandatory reporting of data breaches within 72 hours
• Penalties: Fines up to 4% of global revenue for serious violations

Scope:
The act applies to all companies processing data of Indian citizens, regardless of where the company is based.`,
    source: 'Ministry of Electronics and IT, Government of India',
    sourceLink: 'https://meity.gov.in',
    votes: { yes: 89000, no: 23000, neutral: 12000 }
  },
  3: {
    id: 3,
    title: 'PM Modi Announces ₹10,000 Cr Tech Fund',
    category: 'Latest Updates',
    date: '2025-01-18',
    summary: 'Prime Minister announces major technology fund to boost innovation and startups in India.',
    description: `Prime Minister Narendra Modi announced a landmark ₹10,000 crore Technology Innovation Fund:

Key Highlights:
• Startup Funding: Direct grants and low-interest loans for early-stage tech startups
• Research Grants: Partnerships with IITs and top universities for cutting-edge research
• Skill Development: Training programs to create 1 million skilled tech professionals
• Infrastructure: Development of tech parks in tier-2 and tier-3 cities
• Global Partnerships: Collaboration with leading global tech companies`,
    source: 'Press Information Bureau, Government of India',
    sourceLink: 'https://pib.gov.in',
    votes: { yes: 156000, no: 12000, neutral: 8000 }
  },
  4: {
    id: 4,
    title: 'GST Reform Bill 2025',
    category: 'Bills & Policies',
    date: '2025-01-17',
    summary: 'Major GST reforms to simplify tax structure and reduce burden on MSMEs.',
    description: `The GST Reform Bill 2025 proposes significant changes to simplify the tax structure:

Key Reforms:
• Rate Rationalization: Reduction of tax slabs from 4 to 3 (5%, 12%, 18%)
• MSME Benefits: Increased threshold for GST registration from ₹40 lakh to ₹75 lakh
• Digital Compliance: Simplified return filing through mobile apps
• Input Tax Credit: Streamlined ITC claims with automatic reconciliation
• E-invoicing: Mandatory e-invoicing for businesses above ₹10 crore turnover`,
    source: 'GST Council, Ministry of Finance',
    sourceLink: 'https://gstcouncil.gov.in',
    votes: { yes: 98000, no: 34000, neutral: 18000 }
  },
  5: {
    id: 5,
    title: 'New Labor Code Implementation',
    category: 'Bills & Policies',
    date: '2025-01-16',
    summary: 'Parliament passes new labor code with provisions for gig workers and 4-day work week option.',
    description: `The new Labor Code brings comprehensive reforms to employment laws:

Key Features:
• Gig Worker Rights: Social security benefits for gig economy workers
• Flexible Work Week: Option for 4-day work week with 12-hour shifts
• Minimum Wage: National floor wage increased to ₹250 per day
• Maternity Benefits: Extended maternity leave of 26 weeks
• Digital Contracts: Recognition of digital employment contracts`,
    source: 'Ministry of Labour and Employment, Government of India',
    sourceLink: 'https://labour.gov.in',
    votes: { yes: 112000, no: 45000, neutral: 23000 }
  },
  6: {
    id: 6,
    title: 'SEBI New IPO Guidelines 2025',
    category: 'Business News',
    date: '2025-01-15',
    summary: 'SEBI introduces new IPO guidelines with enhanced investor protection measures.',
    description: `Securities and Exchange Board of India has released new IPO guidelines:

Key Changes:
• Enhanced Disclosures: Detailed financial projections in simplified format
• Lock-in Period: Promoter lock-in reduced from 3 years to 18 months
• Retail Allocation: Minimum 35% allocation reserved for retail investors
• Price Discovery: New price band mechanism to prevent artificial inflation
• Green Shoe Option: Mandatory green shoe option for price stabilization`,
    source: 'Securities and Exchange Board of India',
    sourceLink: 'https://sebi.gov.in',
    votes: { yes: 78000, no: 22000, neutral: 15000 }
  },
  7: {
    id: 7,
    title: 'Tata-Airbus Deal: 40,000 Jobs',
    category: 'Business News',
    date: '2025-01-14',
    summary: 'Tata Group and Airbus announce mega deal to manufacture aircraft components, creating 40,000 new jobs.',
    description: `Tata Group and Airbus have signed a historic agreement:

Deal Highlights:
• Manufacturing Hub: New aerospace facility in Gujarat with ₹15,000 crore investment
• Job Creation: Direct employment for 40,000 workers
• Technology Transfer: Complete technology transfer for aerostructures
• Export Target: Aim to export 60% of production worldwide
• Skill Development: Partnership with ITIs for specialized training`,
    source: 'Department for Promotion of Industry and Internal Trade',
    sourceLink: 'https://dpiit.gov.in',
    votes: { yes: 145000, no: 8000, neutral: 12000 }
  },
  8: {
    id: 8,
    title: 'AI Regulation Framework Bill',
    category: 'IT & Tech',
    date: '2025-01-13',
    summary: 'Government proposes comprehensive AI regulation bill to ensure ethical AI development.',
    description: `The AI Regulation Framework Bill establishes guidelines for AI in India:

Key Provisions:
• Ethical AI: Mandatory ethical impact assessments before deploying AI
• Transparency: AI systems must be explainable for decision-making
• Data Rights: Citizens can opt out of AI-based profiling
• Liability Framework: Clear liability rules for AI-caused harm
• AI Registry: National registry of AI systems in critical sectors`,
    source: 'Ministry of Electronics and Information Technology',
    sourceLink: 'https://meity.gov.in',
    votes: { yes: 67000, no: 28000, neutral: 35000 }
  },
  9: {
    id: 9,
    title: '5G Spectrum Auction Results',
    category: 'IT & Tech',
    date: '2025-01-12',
    summary: 'DoT announces 5G spectrum auction results with ₹1.5 lakh crore revenue.',
    description: `Department of Telecommunications has concluded the 5G spectrum auction:

Results:
• Total Revenue: Government earns ₹1,50,000 crore from the auction
• Winning Bidders: Reliance Jio, Bharti Airtel, Vodafone Idea
• Coverage Commitment: 80% population coverage within 3 years
• Rural Focus: Mandatory 30% coverage in rural areas
• Pricing: 5G services to be priced at par with 4G`,
    source: 'Department of Telecommunications',
    sourceLink: 'https://dot.gov.in',
    votes: { yes: 89000, no: 18000, neutral: 21000 }
  },
  10: {
    id: 10,
    title: 'IPL 2025 Mega Auction Update',
    category: 'Sports',
    date: '2025-01-11',
    summary: 'BCCI announces IPL 2025 mega auction dates with new player retention rules.',
    description: `Board of Control for Cricket in India has announced IPL 2025 details:

Key Updates:
• Auction Dates: February 15-17, 2025 in Jeddah, Saudi Arabia
• Retention Rules: Teams can retain up to 5 players
• New Teams: Two new teams from Ahmedabad and Lucknow
• Salary Cap: Increased salary cap of ₹120 crore per team
• Women's IPL: Expansion to 8 teams announced`,
    source: 'Board of Control for Cricket in India',
    sourceLink: 'https://bcci.tv',
    votes: { yes: 156000, no: 12000, neutral: 8000 }
  },
  11: {
    id: 11,
    title: 'Olympics 2036 India Bid',
    category: 'Sports',
    date: '2025-01-10',
    summary: 'India officially submits bid to host 2036 Olympics with multi-city proposal.',
    description: `Indian Olympic Association has submitted the official bid:

Bid Details:
• Host Cities: Delhi, Mumbai, Bangalore, and Ahmedabad
• Investment: ₹2.5 lakh crore for infrastructure
• Green Olympics: Commitment to carbon-neutral games
• Legacy Plan: Sports facilities to become community centers
• Youth Development: 10-year sports development program`,
    source: 'Indian Olympic Association',
    sourceLink: 'https://olympic.ind.in',
    votes: { yes: 178000, no: 34000, neutral: 28000 }
  },
  12: {
    id: 12,
    title: '⚠️ Cyclone Mandous Alert: Chennai',
    category: 'Crisis',
    date: '2025-01-18',
    summary: 'CRITICAL: Severe cyclonic storm Mandous approaching Tamil Nadu coast. Evacuation orders issued.',
    description: `Indian Meteorological Department has issued a severe weather warning:

⚠️ EMERGENCY ALERT:
• Cyclone Category: Very Severe Cyclonic Storm (150 kmph winds)
• Landfall Expected: January 19, 2025 between 6 PM and 9 PM
• Affected Districts: Chennai, Kanchipuram, Chengalpattu, Tiruvallur, Villupuram
• Evacuation Orders: Mandatory evacuation within 5 km of coast
• Emergency Contacts: NDRF helpline 1078, State emergency 108
• Shelter Locations: 450 relief camps set up`,
    source: 'India Meteorological Department',
    sourceLink: 'https://mausam.imd.gov.in',
    votes: { yes: 0, no: 0, neutral: 0 },
    isCrisis: true
  },
  13: {
    id: 13,
    title: '⚠️ Delhi Air Quality Severe+',
    category: 'Crisis',
    date: '2025-01-17',
    summary: 'CRITICAL: Delhi AQI crosses 500. Schools closed, construction banned. Health advisory issued.',
    description: `Central Pollution Control Board has declared air quality emergency:

⚠️ HEALTH EMERGENCY:
• AQI Level: Severe+ category (500+)
• Health Advisory: Avoid outdoor activities, wear N95 masks
• School Closure: All schools closed till January 22
• Work from Home: Government recommends WFH
• Vehicle Restrictions: Odd-even rule implemented
• Emergency Measures: Water sprinkling, construction ban`,
    source: 'Central Pollution Control Board',
    sourceLink: 'https://cpcb.nic.in',
    votes: { yes: 0, no: 0, neutral: 0 },
    isCrisis: true
  },
  14: {
    id: 14,
    title: 'Rural Digital Connectivity Bill',
    category: 'Bills & Policies',
    date: '2025-01-09',
    summary: 'Bill proposes universal internet access in all villages by 2027.',
    description: `The Rural Digital Connectivity Bill aims to bridge the digital divide:

Key Provisions:
• Universal Access: High-speed internet in all 6 lakh villages by 2027
• BharatNet Expansion: ₹50,000 crore investment for fiber connectivity
• Community WiFi: Free WiFi in all gram panchayats with 50 Mbps
• Digital Literacy: Training for 10 crore rural citizens
• Affordable Devices: Subsidized smartphones for BPL families`,
    source: 'Ministry of Communications',
    sourceLink: 'https://dot.gov.in',
    votes: { yes: 134000, no: 8000, neutral: 12000 }
  },
  15: {
    id: 15,
    title: 'Electric Vehicle Policy Amendment',
    category: 'Latest Updates',
    date: '2025-01-08',
    summary: 'Government announces enhanced subsidies for EVs and 50% GST reduction.',
    description: `Ministry of Heavy Industries has announced major EV policy updates:

Key Changes:
• Enhanced Subsidies: FAME-III with ₹50,000 subsidy on 2-wheelers
• GST Reduction: GST on EVs reduced from 5% to 2.5%
• Charging Infrastructure: 1 charging station every 25 km on highways
• Battery Swapping: New regulations for battery swapping ecosystem
• Manufacturing Incentives: PLI scheme extended with ₹25,000 crore`,
    source: 'Ministry of Heavy Industries',
    sourceLink: 'https://heavyindustries.gov.in',
    votes: { yes: 167000, no: 12000, neutral: 9000 }
  },
  16: {
    id: 16,
    title: 'Startup India 2.0 Launch',
    category: 'Business News',
    date: '2025-01-07',
    summary: 'Government launches Startup India 2.0 with ₹25,000 Cr fund and simplified regulations.',
    description: `Department for Promotion of Industry has launched Startup India 2.0:

Key Features:
• Fund of Funds: ₹25,000 crore for startup investments
• Regulatory Sandbox: Simplified compliance for fintech, healthtech
• Patent Fast-Track: Patent approval within 6 months for startups
• Tax Benefits: 5-year tax holiday extended to 7 years
• Global Connect: Soft-landing programs in 50 countries`,
    source: 'Startup India, DPIIT',
    sourceLink: 'https://startupindia.gov.in',
    votes: { yes: 145000, no: 6000, neutral: 11000 }
  },
  17: {
    id: 17,
    title: 'Semiconductor Mission Update',
    category: 'IT & Tech',
    date: '2025-01-06',
    summary: 'India Semiconductor Mission announces first chip fab in Gujarat with ₹76,000 Cr investment.',
    description: `India Semiconductor Mission has made a landmark announcement:

Key Highlights:
• First Fab Plant: Vedanta-Foxconn in Dholera with ₹76,000 crore investment
• Production Timeline: First chips by Q4 2026, full production by 2028
• Technology Node: 28nm chips initially, 12nm by 2030
• Employment: 25,000 direct jobs, 100,000 indirect jobs
• Ecosystem Development: ₹10,000 crore for ATMP units`,
    source: 'India Semiconductor Mission, MeitY',
    sourceLink: 'https://ism.gov.in',
    votes: { yes: 189000, no: 8000, neutral: 15000 }
  }
};

const BillDetailsScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [userVote, setUserVote] = useState(null);
  const [showVoteConfirm, setShowVoteConfirm] = useState(false);

  const bill = billsData[id] || billsData[1];

  const handleVote = (voteType) => {
    setUserVote(voteType);
    setShowVoteConfirm(true);
    setTimeout(() => setShowVoteConfirm(false), 2000);
  };

  return (
    <div className="bill-details-screen">
      {/* Vote Confirmation Toast */}
      {showVoteConfirm && (
        <div className="vote-toast animate-fade-in">
          ✅ Your vote has been recorded!
        </div>
      )}

      {/* Header */}
      <header className="details-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <button className="share-btn">📤</button>
      </header>

      {/* Bill Content */}
      <main className="details-content">
        <div className="bill-meta">
          <span className="bill-category">{bill.category}</span>
          <span className="bill-dot">•</span>
          <span className="bill-date">
            {new Date(bill.date).toLocaleDateString('en-IN', { 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric' 
            })}
          </span>
        </div>

        <h1 className="bill-title">{bill.title}</h1>
        
        <p className="bill-summary">{bill.summary}</p>

        <div className="bill-description">
          {bill.description.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Source Info Box - Official Document Link */}
        <div className="source-box">
          <span className="source-icon">📄</span>
          <div className="source-content">
            <span className="source-label">📌 Official Source: {bill.source}</span>
            <a href={bill.sourceLink} target="_blank" rel="noopener noreferrer" className="source-link">
              🔗 View Official Government Document →
            </a>
          </div>
        </div>

        {/* Voting Section */}
        <div className="voting-section">
          <h3>Cast Your Vote</h3>
          <p className="voting-subtitle">Your opinion matters. Vote anonymously.</p>
          
          <div className="vote-buttons">
            <button 
              className={`vote-btn yes ${userVote === 'yes' ? 'active' : ''}`}
              onClick={() => handleVote('yes')}
            >
              <span className="vote-icon">✔️</span>
              <span className="vote-label">Yes</span>
              <span className="vote-hindi">(हाँ)</span>
            </button>
            
            <button 
              className={`vote-btn no ${userVote === 'no' ? 'active' : ''}`}
              onClick={() => handleVote('no')}
            >
              <span className="vote-icon">✖️</span>
              <span className="vote-label">No</span>
              <span className="vote-hindi">(नहीं)</span>
            </button>
            
            <button 
              className={`vote-btn neutral ${userVote === 'neutral' ? 'active' : ''}`}
              onClick={() => handleVote('neutral')}
            >
              <span className="vote-icon">●</span>
              <span className="vote-label">Neutral</span>
              <span className="vote-hindi">(तटस्थ)</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button 
            className="btn btn-primary btn-full"
            onClick={() => navigate(`/results/${bill.id}`)}
          >
            📊 View Results
          </button>
          <button 
            className="btn btn-secondary btn-full"
            onClick={() => navigate(`/comments/${bill.id}`)}
          >
            💬 Join Comments
          </button>
        </div>
      </main>
    </div>
  );
};

export default BillDetailsScreen;
