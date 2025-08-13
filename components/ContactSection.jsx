export default function ContactSection() {
  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "wanjaperpetual916@gmail.com",
      link: "mailto:wanjaperpetual916@gmail.com?subject=Portfolio%20Contact",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "📱",
      label: "Phone",
      value: "0716199985",
      link: "tel:+254716199985",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: "📍",
      label: "Location",
      value: "Nairobi, Kenya",
      subValue: "P.O. Box 5159-00506, Nyayo Bunyala Road",
      link: null,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const opportunities = [
    "Freelance & Contract work",
    "Startup & Business collaborations", 
    "Machine Learning projects",
    "Full-stack development",
    "Mentoring & Knowledge sharing",
    "Speaking engagements"
  ];

  const references = [
    {
      name: "Miss Fridah Warure",
      title: "Director",
      company: "Assertive Cyber and Computer Services",
      email: "marcelawnn@gmail.com",
      phone: "+254721613207"
    },
    {
      name: "Mr Rashick Amiro", 
      title: "Director",
      company: "Spotted Anywhere LTD",
      email: "spottedanywhere@gmail.com",
      phone: "+254705919979",
      address: "Nextgen Mall, 3rd Floor, Suite 35"
    },
    {
      name: "Judy Nzioka",
      title: "Human Resource Manager", 
      company: "Kenya Women & Children's Wellness Centre",
      phone: "+254700396838"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Let's Connect
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to collaborate on your next project? I'm always excited to discuss new opportunities and innovative ideas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Get in Touch</h3>
              
              {contactInfo.map((contact, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${contact.color} flex items-center justify-center text-2xl shadow-lg flex-shrink-0`}>
                    {contact.icon}
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-semibold text-gray-900 mb-1">{contact.label}</h4>
                    {contact.link ? (
                      <a 
                        href={contact.link}
                        className={`text-lg bg-gradient-to-r ${contact.color} bg-clip-text text-transparent hover:underline font-medium`}
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-lg text-gray-700 font-medium">{contact.value}</p>
                    )}
                    {contact.subValue && (
                      <p className="text-sm text-gray-600 mt-1">{contact.subValue}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick Contact Button */}
              <div className="pt-6">
                <a
                  href="mailto:wanjaperpetual916@gmail.com?subject=Portfolio%20Contact&body=Hi%20Perpetual,%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20discuss..."
                  className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Send Message
                </a>
              </div>
            </div>

            {/* Opportunities */}
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Open to Opportunities</h3>
              
              <div className="grid grid-cols-1 gap-4">
                {opportunities.map((opportunity, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600"></div>
                    <span className="text-gray-700 font-medium">{opportunity}</span>
                  </div>
                ))}
              </div>

              {/* Interests */}
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
                <h4 className="font-semibold mb-3">Activities & Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {["Theater", "Environmental Conservation", "Art", "Sports", "Travel"].map((interest, index) => (
                    <span key={index} className="px-3 py-1 bg-white/20 rounded-full text-sm">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* References Section */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Professional References</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {references.map((reference, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h4 className="font-bold text-gray-900 mb-1">{reference.name}</h4>
                  <p className="text-purple-600 font-semibold mb-1">{reference.title}</p>
                  <p className="text-gray-700 text-sm mb-3">{reference.company}</p>
                  
                  <div className="space-y-1 text-sm text-gray-600">
                    {reference.email && (
                      <p>📧 {reference.email}</p>
                    )}
                    <p>📱 {reference.phone}</p>
                    {reference.address && (
                      <p>📍 {reference.address}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center mt-16">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start Something Amazing?</h3>
              <p className="text-gray-700 mb-8">
                Whether you have a project in mind, need consultation, or just want to connect, 
                I'd love to hear from you. Let's build something impactful together.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:wanjaperpetual916@gmail.com?subject=Let's%20Collaborate"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Start a Conversation
                </a>
                <a
                  href="tel:+254716199985"
                  className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300"
                >
                  Call Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
