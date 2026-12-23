import React from 'react'

const About = () => {
  return (
    <div name="about" className='w-full h-screen bg-gradient-to-b from-gray-800 to-black text-white'>
      <div className='max-w-screen-lg w-full h-full p-4 mx-auto flex flex-col justify-center'>
        <div className='pb-8'>
            <p className='text-4xl font-bold inline border-b-4 border-gray-500'>About</p>
        </div>
        <p className='md:text-xl md:mt-8'>
          I&apos;m Karan Singh, a DevOps Engineer with experience in cloud infrastructure,
          Infrastructure as Code, and CI/CD. At NatWest Group, I work with GCP,
          Terraform, and GitLab CI/CD to automate provisioning and support reliable
          deployments. Previously, I worked with AWS at AmpleTrails and gained
          experience in network engineering.
        </p>

        <p className='md:text-xl mt-6'>
          I also have a background in front-end and responsive web design, using
          HTML, CSS, JavaScript, React, Bootstrap, and Tailwind CSS. I hold a B.Tech
          in Computer Science from RPS Group of Institutions. I enjoy solving
          practical problems, collaborating with teams, and continuing to grow in
          cloud, automation, and web technologies.
        </p>
      </div>
    </div>
  )
}

export default About
