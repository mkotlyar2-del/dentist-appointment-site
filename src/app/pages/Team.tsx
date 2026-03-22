import { Mail, Award } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    role: 'Lead Dentist, DDS',
    specialty: 'General & Cosmetic Dentistry',
    bio: 'With over 15 years of experience, Dr. Mitchell is passionate about creating beautiful, healthy smiles. She graduated from Columbia University College of Dental Medicine and continues to stay at the forefront of dental innovations.',
    email: 'sarah.mitchell@apexdental.com'
  },
  {
    id: 2,
    name: 'Dr. James Chen',
    role: 'Oral Surgeon, DMD',
    specialty: 'Oral & Maxillofacial Surgery',
    bio: 'Dr. Chen specializes in complex dental surgeries and implant procedures. He completed his residency at NYU Langone and is board-certified in oral and maxillofacial surgery.',
    email: 'james.chen@apexdental.com'
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    role: 'Orthodontist, DDS',
    specialty: 'Orthodontics & Alignment',
    bio: 'Dr. Rodriguez has helped thousands of patients achieve their perfect smile through innovative orthodontic treatments. She is certified in Invisalign and traditional braces.',
    email: 'emily.rodriguez@apexdental.com'
  },
  {
    id: 4,
    name: 'Maria Thompson',
    role: 'Dental Hygienist, RDH',
    specialty: 'Preventive Care',
    bio: 'Maria brings warmth and expertise to every cleaning. With 10 years of experience, she is dedicated to patient education and preventive dental care.',
    email: 'maria.thompson@apexdental.com'
  }
];

export function Team() {
  return (
    <div className="min-h-screen">
      <div className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl text-primary mb-4">Meet Our Team</h1>
          <p className="text-lg text-muted-foreground">
            Expert dental professionals dedicated to your oral health
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teamMembers.map(member => (
            <div key={member.id} className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-secondary">
              <div className="bg-primary p-6 text-white">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl mb-4">
                  👨‍⚕️
                </div>
                <h2 className="text-2xl mb-1">{member.name}</h2>
                <p className="text-white/90">{member.role}</p>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4 text-primary">
                  <Award className="w-5 h-5" />
                  <p className="font-semibold">{member.specialty}</p>
                </div>
                
                <p className="text-foreground leading-relaxed mb-4">
                  {member.bio}
                </p>

                <a 
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{member.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Section */}
        <div className="mt-16 bg-secondary rounded-lg p-8">
          <h2 className="text-2xl text-primary mb-4">Our Commitment to Excellence</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-foreground">
            <div>
              <h3 className="font-semibold mb-2">Continuing Education</h3>
              <p className="text-sm">
                Our team regularly attends seminars and training to stay current with the latest dental technologies and techniques.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Patient-Centered Care</h3>
              <p className="text-sm">
                We take time to listen to your concerns and create personalized treatment plans that fit your needs and budget.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">State-of-the-Art Technology</h3>
              <p className="text-sm">
                We invest in the latest dental equipment to provide you with the most comfortable and effective treatments available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
