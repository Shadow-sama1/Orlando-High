const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">About Orlando High School</h1>

        {/* School History */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-4">Our History</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">2020</h3>
              <p>School founded with a vision for excellence.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">2022</h3>
              <p>Expanded facilities and introduced new programs.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">2024</h3>
              <p>Achieved top rankings in state examinations.</p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Mission</h2>
              <p>To provide quality education that empowers students to become responsible citizens and leaders in their communities.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Vision</h2>
              <p>To be a leading educational institution known for academic excellence, innovation, and character development.</p>
            </div>
          </div>
        </section>

        {/* Alumni Highlights */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-4">Alumni Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold">John Doe</h3>
              <p>CEO of Tech Innovations</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold">Jane Smith</h3>
              <p>Renowned Scientist</p>
            </div>
          </div>
        </section>

        {/* School Statistics */}
        <section>
          <h2 className="text-3xl font-semibold mb-4">School Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-primary text-white p-4 rounded-lg text-center">
              <h3 className="text-2xl font-bold">1500</h3>
              <p>Students</p>
            </div>
            <div className="bg-primary text-white p-4 rounded-lg text-center">
              <h3 className="text-2xl font-bold">80</h3>
              <p>Teachers</p>
            </div>
            <div className="bg-primary text-white p-4 rounded-lg text-center">
              <h3 className="text-2xl font-bold">50</h3>
              <p>Achievements</p>
            </div>
            <div className="bg-primary text-white p-4 rounded-lg text-center">
              <h3 className="text-2xl font-bold">95%</h3>
              <p>Pass Rate</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;