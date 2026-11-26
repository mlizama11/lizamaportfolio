import { Section, SectionTitle } from './layout/Section';

export default function About() {
  return (
    <Section id="about">
      <SectionTitle className="text-3xl font-bold">About Me</SectionTitle>
      <p className="text-foreground/70 max-w-3xl text-sm leading-8 sm:text-base">
        I am a Full Stack Developer skilled in <b>TypeScript</b>, <b>React</b>,{' '}
        <b>Node</b>, and <b>NestJS</b>, with professional experience in software
        development since 2021. Also, as a professional journalist, I have
        strong skills in communications. I’m passionate about sustainable
        development, nature conservation, politics, and ecotourism.
      </p>
      <p className="text-foreground/70 max-w-3xl text-sm leading-8 sm:text-base">
        Between late 2020 and 2021, I completed my studies as a Full Stack
        Developer (MERN stack) at the Digital Career Institute (DCI) in Germany.
        From late 2021 to mid-2025, I worked at a startup called I Planted GmbH
        in Cologne. During this period, I applied the skills I acquired at DCI
        to develop a software application utilizing React and Nest with a SQL
        database. I collaborated closely with a talented team to implement
        innovative ideas, enhance the application’s functionality, and
        contribute to the development of digital tools for CO2 emissions
        reporting.
      </p>
      <p className="text-foreground/70 max-w-3xl text-sm leading-8 sm:text-base">
        Currently, I am pursuing German language proficiency with the objective
        of attaining the B2 level. Concurrently, I am enrolled in courses aimed
        at enhancing my frontend and backend skills in various domains,
        including Python, DevOps, PHP, Artificial Intelligence, Angular, and
        Vue. These courses are on the platform{' '}
        <a
          className="underline"
          target="_blank"
          rel="noreferrer"
          href="https://master.dev/"
        >
          master.dev
        </a>
        .
      </p>
    </Section>
  );
}
