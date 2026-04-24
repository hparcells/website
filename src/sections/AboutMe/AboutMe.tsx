import classes from './AboutMe.module.scss';

function AboutMe() {
  return (
    <div className={classes.root}>
      <h1>About Me</h1>

      <div className={classes.wrapper}>
        <div className={classes.content}>
          {/* <p>
            Currently a fourth year Computer Science student out of southeast Michigan seeking for
            early career opportunities in software and web development. I'm a self-taught programmer
            dating back to 2014-15 with a background in Java and C++, eventually finding my niche in
            the endless world of web development. After exploring various technologies, I've found
            myself enjoying working with the MERN stack and Next.js on some of my latest projects.
          </p> */}
          <p>
            I'm a fourth-year Computer Science student based in Southeast Michigan with a focus on
            full-stack web development. I began my journey in software development in 2014 with with
            Java and C++ before finding my niche in web development.
          </p>
          <p>
            Over time, I've developed a strong interest in building scalable, user-focused
            applications, enjoying working with technologies React, Next.js, and the MERN stack. I'm
            currently looking for early-career opportunities where I can continue learning and
            contribute to real-world systems.
          </p>
        </div>
        <div className={classes.content}>
          <div className={classes.chips}>
            <div className={classes.chip}>React</div>
            <div className={classes.chip}>Next.js</div>
            <div className={classes.chip}>TypeScript</div>
            <div className={classes.chip}>Express</div>
            <div className={classes.chip}>REST</div>
            <div className={classes.chip}>MongoDB</div>
            <div className={classes.chip}>SQL</div>
            <div className={`${classes.chip} ${classes.secondaryChip}`}>Python</div>
            <br />
            <br />
            <div className={classes.chip}>Figma</div>
            <div className={`${classes.chip} ${classes.secondaryChip}`}>Java</div>
            <div className={`${classes.chip} ${classes.secondaryChip}`}>Ignition Perspective</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
