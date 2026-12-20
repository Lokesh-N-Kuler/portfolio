export default function About() {
  return (
    <section
      id="about"
      className="border-t border-dark-outline-variant bg-dark-surface-container-low"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-dark-primary uppercase">
              About Me
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">
              Engineering clarity from first principles.
            </h2>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
              Computer Science Engineering student with a foundation in Data Structures and
              Algorithms, Object-Oriented Programming, and software development. Proficient in
              C++, Python, Java, and MySQL, with hands-on experience building web applications using
              React.js, JavaScript, and TypeScript.
            </p>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Developed academic and personal projects involving REST API integration, database
              management, interactive maps, and AI-powered applications. Interested in solving
              practical problems, writing maintainable code, and contributing to real-world
              software products as an SDE Intern or Software Engineer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
