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
    { name: 'Mr. Chinedu Odiaka', role: 'Managing Director/CEO', image: '/team/chinedu-odiaka.webp' },
    { name: 'Mary Nnaji', role: 'Chief Operating Officer', image: '/team/mary-nnaji.webp' },
    { name: 'Chuka Okafor', role: 'Procurement Manager', image: '/team/chuka-okafor.webp' },
    { name: 'Nnenna Nwoko', role: 'Sales & Marketing Manager', image: '/team/nnenna-nwoko.webp' },
    { name: 'Sylvester Idoko', role: 'Head, Health and Safety Department', image: '/team/slyvester-idoko.webp' },

    { name: 'Jude Momoh', role: 'Head, Accounts Department', image: '/team/jude-momoh.webp' },
    {name: 'Mustapha Hashem', role: 'Project Coordinator', image: '/team/mustapha-hashem.webp'},
    // { name: 'Bilal Awkal', role: 'Construction Manager', image: '/team/bilal-awkal.webp' },
    { name: 'Chidozie Ndubuaku', role: 'Supervisor, Storekeeping', image: '/team/chidozie-ndubuaku.webp' },
    { name: 'Arthur Usman', role: 'Chief Surveyor', image: '/team/arthur-usman.webp' },

    { name: 'El Ammar Haidar Ali', role: 'Foreman', image: '/team/el-ammar-haidar-ali.webp' },
    { name: 'Ifeanyi Nmegwa', role: 'HR & Admin Manager', image: '/team/ifeanyi-nmegwa.webp' },
  ] as TeamMember[],
}