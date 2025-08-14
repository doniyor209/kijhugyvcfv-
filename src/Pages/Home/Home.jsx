import { useEffect, useRef } from 'react';
import Header from '../../components/Header/Header';
import './home.css';

function Home() {
  const circleRefs = useRef([]);
  const formRef = useRef(null);

  useEffect(() => {
    function createCircle(container) {
      const radius = 70;
      const circumference = 2 * Math.PI * radius;

      container.innerHTML = `
        <svg width="150" height="150">
          <circle class="bg" cx="75" cy="75" r="${radius}"></circle>
          <circle class="progress" cx="75" cy="75" r="${radius}"></circle>
        </svg>
        <div class="number">0</div>
      `;

      const progress = container.querySelector('.progress');
      const numberText = container.querySelector('.number');
      const maxValue = parseInt(container.dataset.max, 10);
      const duration = parseInt(container.dataset.duration, 10);
      const color = container.dataset.color;

      progress.style.stroke = color;
      progress.style.strokeDasharray = circumference;

      return { progress, numberText, maxValue, duration, circumference };
    }

    function animateCircle(circleObj, callback) {
      let startTime = null;

      function setProgress(value) {
        const percent = value / circleObj.maxValue;
        const offset = circleObj.circumference - percent * circleObj.circumference;
        circleObj.progress.style.strokeDashoffset = offset;
        circleObj.numberText.textContent = Math.floor(value);
      }

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        let value = (elapsed / circleObj.duration) * circleObj.maxValue;
        if (value > circleObj.maxValue) value = circleObj.maxValue;
        setProgress(value);

        if (elapsed < circleObj.duration) {
          requestAnimationFrame(step);
        } else {
          setTimeout(callback, 500);
        }
      }

      setProgress(0);
      requestAnimationFrame(step);
    }

    const circles = circleRefs.current.map((el) => createCircle(el));

    function runSequence(index = 0) {
      animateCircle(circles[index], () => {
        runSequence((index + 1) % circles.length);
      });
    }

    runSequence();
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(formRef.current);
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    console.log('Form Data:', data);
    alert('Form sent successfully!');
    formRef.current.reset();
  };

  return (
    <div>
      <Header />
      <main>
        <section className="section1">
          <div className="container">
            <div className="Section1">
              <div className="HeroText">
                <h1>
                  CREATE <span>X</span> <br />
                  CONSTRUCTION
                </h1>
                <p>
                  Cras ultrices leo vitae non viverra. Fringilla nisi quisque <br /> consequat, dignissim vitae proin ipsum sed. Pellentesque nec <br /> turpis purus eget pellentesque integer ipsum elementum felis.
                </p>
                <button className="btn1">Learn More About Us</button>
                <button className="btn2">Submit Request</button>
                <div className="pager">
                  <div className="border"><div className="page">01</div></div>
                  <div className="border"><div className="page">02</div></div>
                  <div className="border"><div className="page">03</div></div>
                  <div className="border"><div className="page">04</div></div>
                </div>
              </div>
            </div>
            <div className="boxRight"><i className="fa-solid fa-arrow-right"></i></div>
            <div className="boxLeft"><i className="fa-solid fa-arrow-left"></i></div>
          </div>
        </section>

        <section className="section2">
          <div className="container">
            <h4 className="q">We are Createx Construction Bureau </h4>
            <p className="w">We are rightfully considered to be the best construction company in the USA.</p>
            <div className="mediaBackground">
              <video
                src="https://videos.pexels.com/video-files/7163092/7163092-uhd_2560_1440_24fps.mp4"
                controls
                autoPlay
                loop
              ></video>
            </div>
          </div>
        </section>

        <section className="section3">
          <div className="container">
            <h1 className="e">Our core values</h1>
            <p className="r">Our mission is to set the highest standards for construction sphere. </p>

            <div className="MiniComments">
              <div className="miniCard1">
                <img src="./c.svg" alt="" />
                <h5>Quality</h5>
                <p>Culpa nostrud commodo ea consequat <br /> aliquip reprehenderit. Veniam velit <br /> nostrud aliquip sunt.</p>
              </div>
              <div className="miniCard1">
                <img src="./d.svg" alt="" />
                <h5>Safety</h5>
                <p>Anim reprehenderit sint voluptate <br /> exercitation adipisicing laborum <br /> adipisicing. Minim empor est ea.</p>
              </div>
              <div className="miniCard1">
                <img src="./e.svg" alt="" />
                <h5>Comfort</h5>
                <p>Sit veniam aute dolore adipisicing nulla <br /> sit culpa. Minim mollit voluptate <br /> ullamco proident ea ad.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section4">
          <div className="container">
            <div className="Box">
              <h2>Want to know more? Ask us a question:</h2>
              <div className="dfInput">
                <div className="InputText">
                  <h3>Name</h3>
                  <input type="text" placeholder="Your name" />
                </div>
                <div className="InputText">
                  <h3>Phone</h3>
                  <input type="text" placeholder="Your phone" />
                </div>
                <div className="InputText">
                  <h3>Message</h3>
                  <input type="text" placeholder="Your message" />
                </div>
                <button className="btn1221">SEND</button>
              </div>
            </div>
          </div>
        </section>

        <section className="section5">
          <div className="container">
            <h1>Our services</h1>
            <p>Createx Construction Bureau is a construction giant with a full range of construction services.</p>

            <div className="MiniMiniBoxes">
              <div className="MiniMiniBox">
                <i className="fa-solid fa-cubes"></i>
                <h3>Construction</h3>
              </div>
              <div className="MiniMiniBox1">
                <i className="fa-solid fa-scroll"></i>
                <h3>Project Development</h3>
              </div>
              <div className="MiniMiniBox2">
                <i className="fa-solid fa-suitcase"></i>
                <h3>Interior Design</h3>
              </div>
              <div className="MiniMiniBox3">
                <i className="fa-solid fa-paint-roller"></i>
                <h3>Repairs</h3>
              </div>
            </div>
            <div className="dfBottom">
              <h2>Learn more about our services</h2>
              <button className="btn4">View services</button>
            </div>
          </div>
        </section>

        <section className="section6">
          <div className="container">
            <h1 className="r">
              Browse our selected projects <br />
              and learn more about our work
            </h1>

            <div className="CardOta123321">
              <div className="CardBola123321">
                <img src="./m.jpg" alt="" />
                <h3>Red Finger Building</h3>
                <p>Business Centers</p>
                <button className="btn5">View Project</button>
              </div>
              <div className="CardBola123321">
                <img src="./n.png" alt="" />
                <h3>Cubes Building</h3>
                <p>Business Centers</p>
                <button className="btn5">View Project</button>
              </div>
              <div className="CardBola123321">
                <img src="./l.png" alt="" />
                <h3>The Pencil Building</h3>
                <p>Stores & Malls</p>
                <button className="btn5">View Project</button>
              </div>
            </div>
            <div className="dfBottom">
              <h2>Explore all our works</h2>
              <button className="btn6">View portfolio</button>
            </div>
          </div>
        </section>

        <section className="section7">
          <div className="container">
            <h1 className="t">Supported by 12+ partners</h1>
            <div className="LogosDf">
              <img src="./o.png" alt="" />
              <img src="./p.png" alt="" />
              <img src="./q.png" alt="" />
              <img src="./r.png" alt="" />
              <img src="./s.png" alt="" />
            </div>

            <div className="Display">
              <div className="heroText123321">
                <h1>What our clients are saying</h1>
                <img src="./t.png" alt="" />
                <p>
                  Ipsum aute sunt aliquip aute et occaecat. Anim minim do cillum eiusmod enim. <br /> Consectetur magna cillum consequat minim <br /> laboris cillum laboris voluptate minim proident exercitation ullamco.
                </p>
                <h6>Shawn Edwards</h6>
                <span>Position, Company name</span>
              </div>
              <img src="./v.jpg" alt="" />
            </div>
          </div>
        </section>

        <section className="section8">
          <div className="container">
            <h1 className="y">Some facts and figures</h1>
            <div className="DfCircle">
              <div
                className="my-circle-progress"
                data-max="98"
                data-color="#FFA500"
                data-duration="3000"
                ref={(el) => (circleRefs.current[0] = el)}
              ></div>

              <div
                className="my-circle-progress"
                data-max="20"
                data-color="#FF0000"
                data-duration="3000"
                ref={(el) => (circleRefs.current[1] = el)}
              ></div>

              <div
                className="my-circle-progress"
                data-max="9452"
                data-color="#4A7CFF"
                data-duration="3000"
                ref={(el) => (circleRefs.current[2] = el)}
              ></div>

              <div
                className="my-circle-progress"
                data-max="100"
                data-color="#00FF00"
                data-duration="3000"
                ref={(el) => (circleRefs.current[3] = el)}
              ></div>
            </div>
            <div className="dfText">
              <h3>Totally satisfied clients</h3>
              <h3>Years of experience</h3>
              <h3>Working hours spent</h3>
              <h3>Succeeded projects</h3>
            </div>
          </div>
        </section>

        <section className="section10">
          <div className="container">
            <div className="form-container">
              <h2>A quick way to discuss details</h2>
              <form id="contactForm" ref={formRef} onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label>Name*</label>
                  <input type="text" name="name" placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label>Phone*</label>
                  <input type="tel" name="phone" placeholder="Your phone number" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" placeholder="Your working email" />
                </div>
                <div className="form-group">
                  <label>Message*</label>
                  <textarea name="message" placeholder="Your message" required></textarea>
                </div>
                <div className="checkbox">
                  <input type="checkbox" name="agree" required />
                  <label>I agree to receive communications from Createx Construction Bureau.</label>
                </div>
                <button type="submit" className="btn">SEND REQUEST</button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer class="footer">
        <div class="container footer-container">
          <div class="footer-left">
            <h2 class="logo">CREATE <span>X</span></h2>
            <p class="footer-text">
              Createx Construction Bureau has been successfully operating in the USA construction
              market since 2000. We are proud to offer you quality construction and exemplary service.
              Our mission is to set the highest standards for construction sphere.
            </p>
            <div class="social-icons">
              <i class="fa-brands fa-whatsapp"></i>
              <i class="fa-brands fa-facebook-messenger"></i>
              <i class="fa-brands fa-facebook-f"></i>
              <i class="fa-brands fa-twitter"></i>
              <i class="fa-brands fa-youtube"></i>
            </div>
          </div>

          <div class="footer-right">
            <h3>Let’s stay in touch</h3>
            <form class="subscribe-form">
              <input type="email" placeholder="Your email address" required />
              <button type="submit">SUBSCRIBE</button>
            </form>
            <p class="subscribe-note">
              *Subscribe to our newsletter to receive communications and early updates from Createx Construction Bureau.
            </p>
          </div>
        </div>

        <div class="footer-links container">
          <div>
            <h4>HEAD OFFICE</h4>
            <p><strong>Address:</strong> 8502 Preston Rd. Inglewood, New York</p>
            <p><strong>Call:</strong> (405) 555-0128</p>
            <p><strong>Email:</strong> hello@createx.com</p>
          </div>
          <div>
            <h4>WHO WE ARE</h4>
            <a href="#">About Us</a>
            <a href="#">Available Positions</a>
            <a href="#">Contacts</a>
          </div>
          <div>
            <h4>OUR EXPERIENCE</h4>
            <a href="#">Services</a>
            <a href="#">Work</a>
            <a href="#">News</a>
          </div>
        </div>

        <div class="footer-bottom container">
          <p>© All rights reserved. Made with <span class="heart">❤</span> by Createx Studio</p>
          <a
            href="#"
            className="go-top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <i className="fa-solid fa-arrow-up"></i>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default Home;
