// constants/our-team.ts

export interface TeamMember {
  name: string
  role: string
  image: string
}

export const ourTeamPage = {
  eyebrow: 'Our Team',
  title: 'Meet The Team',
  intro:
    'Every project we deliver is backed by a team of dedicated professionals across development, sales, and property management \u2014 committed to the same standard of integrity that defines Gloch Stylistic.',
  members: [
    { name: 'Mr. Chinedu Odiaka', role: 'Managing Director/CEO', image: '/team/chinedu-odiaka.png' },
    { name: 'Mary Nnaji', role: 'Chief Operating Officer', image: '/team/mary-nnaji.png' },
    { name: 'Chuka Okafor', role: 'Procurement Manager', image: '/team/chuka-okafor.png' },
    { name: 'Nnenna Nwoko', role: 'Sales & Marketing Manager', image: '/team/nnenna-nwoko.png' },
    { name: 'Sylvester Idoko', role: 'Head, Health and Safety Department', image: '/team/slyvester-idoko.jpeg' },

    { name: 'Jude Momoh', role: 'Head, Accounts Department', image: '/team/jude-momoh.PNG' },
    {name: 'Mustapha Hashem', role: 'Project Coordinator', image: '/team/mustapha-hashem.png'},
    // { name: 'Bilal Awkal', role: 'Construction Manager', image: '/team/bilal-awkal.png' },
    { name: 'Chidozie Ndubuaku', role: 'Supervisor, Storekeeping', image: '/team/chidozie-ndubuaku.jpeg' },
    { name: 'Arthur Usman', role: 'Chief Surveyor', image: '/team/arthur-usman.jpeg' },

    { name: 'El Ammar Haidar Ali', role: 'Foreman', image: '/team/el-ammar-haidar-ali.png' },
    { name: 'Ifeanyi Nmegwa', role: 'HR & Admin Manager', image: '/team/ifeanyi-nmegwa.png' },
  ] as TeamMember[],
}