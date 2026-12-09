import * as qualificationApi from '../api/api-qualification.js'
import RecordList from '../components/RecordList'

const api = { ...qualificationApi, idName: 'qualificationId', objectName: 'qualification' }

function Education() {
  return (
    <main className="education-page">

      {/* education */}
      <section className="education-hero">
        <div className="section-container">

          <p className="section-label">EDUCATION</p>

          <h1>Education</h1>

          <p className="education-intro">
            My studies cover digital health technology, design and
            psychology.
          </p>

        </div>
      </section>


      {/* current program */}
      <section className="education-main">
        <div className="section-container">

          <div className="education-entry featured-education">

            <div className="education-year">
              <span>2026</span>
              <div className="education-line"></div>
              <span>Present</span>
            </div>

            <div className="education-details">

              <p className="education-status">
                CURRENT PROGRAM
              </p>

              <h2>Digital Health Engineering Technology</h2>

              <h3>Centennial College</h3>

              <p className="education-description">
                Advanced Diploma, January 2026 – present. The program
                combines software development, database systems and health
                information systems for work in healthcare technology.
              </p>

              <h4 className="course-heading">Courses</h4>
              <ul className="course-list">
                <li>Programming I and II (C#)</li>
                <li>Database Concepts and Advanced Database Concepts (Oracle SQL, PL/SQL)</li>
                <li>Client-Side Web Development (HTML, CSS, JavaScript)</li>
                <li>Web Application Development (MERN: MongoDB, Express, React, Node.js)</li>
                <li>Software Engineering Fundamentals</li>
                <li>Software Systems Design (UML, design patterns)</li>
                <li>Linux</li>
                <li>Health Information Systems</li>
              </ul>
            </div>
          </div>

          {/* fashion and design */}
          <div className="education-entry previous-education">

            <div className="education-marker">
              <span>DESIGN</span>
            </div>

            <div className="education-details">

              <h2>Fashion Techniques and Design</h2>

              <h3>George Brown College</h3>

              <p className="education-location">Diploma with Honours • 2021–2022</p>
              <p className="education-description">
                International Student Postsecondary Scholarship and Dean's
                List every semester. Studied technical construction, pattern
                making and design for the end user.
              </p>

            </div>

          </div>


          {/* psychology */}
          <div className="education-entry psychology-education">

            <div className="education-marker">
              <span>PSYCHOLOGY</span>
            </div>

            <div className="education-details">

              <h2>
                Associate of Arts and Sciences — Psychology
              </h2>

              <h3>
                Dominica State College
              </h3>

              <p className="education-location">
                Roseau, Commonwealth of Dominica • 2009–2012
              </p>

              <p className="education-description">
                Studies in psychology and human behaviour, with additional
                courses in Biology.
              </p>

            </div>

          </div>

        </div>
      </section>


      <RecordList
        label="Qualification"
        kicker="CERTIFICATES"
        heading="Courses and certificates"
        api={api}
      />

    </main>
  )
}

export default Education