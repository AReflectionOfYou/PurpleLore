// PurpleLore: 15 questions for Minnesota Vikings fans.
// The format is described in docs/QUIZ_FORMAT.md in AReflectionOfYou/LoresCore.
// Check it after any change: node lores-core/check-quiz.js
// Sources were checked by hand; see docs/sources.md.
window.LORE_QUIZ = {
  name: 'PurpleLore',
  intro: '15 questions for Minnesota Vikings fans, from easy to really hard.',
  caption: 'Purple is what Minnesota Vikings fans wear, and lore is what they pass down: the great teams, the heartbreaks and the stories everyone tells. ' +
    'The team\u2019s name isn\u2019t in the title because a fan made this, not the team.',
  url: 'https://areflectionofyou.github.io/PurpleLore/',
  year: 2026,
  color: '#5b3f8f',
  notice: 'A fan-made game. Not affiliated with or endorsed by the Minnesota Vikings or the NFL.',
  tiers: ['Easy', 'Famous eras', 'Deep cuts'],
  titles: [
    { min: 0, title: 'Bandwagon' },
    { min: 4, title: 'Tailgater' },
    { min: 8, title: 'Season Ticket Holder' },
    { min: 12, title: 'Team Captain' },
    { min: 15, title: 'Bud Grant' }
  ],
  linkedSources: 2,
  questions: [
    // Tier 1: Easy
    {
      id: 'stadium',
      tier: 1,
      question: 'What stadium do the Vikings call home?',
      options: ['Target Field', 'U.S. Bank Stadium', 'Lambeau Field', 'Huntington Bank Stadium'],
      answer: 'U.S. Bank Stadium',
      fact: 'The Vikings moved into U.S. Bank Stadium, in Minneapolis, for the 2016 season.',
      sources: [
        { name: 'Vikings.com, 10 seasons at U.S. Bank Stadium', url: 'https://www.vikings.com/news/us-bank-stadium-10-seasons-top-moments-memories' },
        { name: 'EBSCO, Minnesota Vikings', url: 'https://www.ebsco.com/research-starters/sports-and-leisure/minnesota-vikings' }
      ]
    },
    {
      id: 'skol',
      tier: 1,
      question: 'Two drumbeats, a clap, and then Vikings fans shout what word?',
      options: ['Valhalla', 'Victory', 'Skol', 'Thunder'],
      answer: 'Skol',
      fact: 'The chant arrived with the new stadium in 2016 and was borrowed from fans of Iceland\u2019s national soccer team.',
      sources: [
        { name: 'FOX 9, how the Skol chant came to be', url: 'https://fox9.com/news/how-the-vikings-signature-skol-chant-came-to-be' },
        { name: 'Vikings.com, the Skol chant', url: 'https://www.vikings.com/news/vikings-skol-chant-stirs-emotion-in-locker-room-iceland-17747114' }
      ]
    },
    {
      id: 'defense',
      tier: 1,
      question: 'What was the nickname of the Vikings\u2019 great defensive line of the late 1960s and 1970s?',
      options: ['Purple People Eaters', 'Steel Curtain', 'Fearsome Foursome', 'Doomsday Defense'],
      answer: 'Purple People Eaters',
      fact: 'The famous four were Alan Page, Carl Eller, Jim Marshall and Gary Larsen.',
      sources: [
        { name: 'Vikings.com, Alan Page\u2019s MVP season', url: 'https://www.vikings.com/news/alan-page-nfl-mvp-honor-50-years-later' },
        { name: 'KARE 11, the Purple People Eaters look back', url: 'https://www.kare11.com/article/sports/nfl/vikings/purple-people-eaters-reflect-back-on-defensive-dominance/89-3ce4c720-e326-47e1-b5c8-39e521103d1f' }
      ]
    },
    {
      id: 'moss',
      tier: 1,
      question: 'Which rookie caught 17 touchdown passes for the Vikings in 1998?',
      options: ['Cris Carter', 'Jake Reed', 'Percy Harvin', 'Randy Moss'],
      answer: 'Randy Moss',
      fact: 'Moss led the whole league in touchdown catches that year and broke the rookie record, which had been 13.',
      sources: [
        { name: 'Pro Football Hall of Fame, Randy Moss', url: 'https://www.profootballhof.com/players/randy-moss/stats/' },
        { name: 'Vikings.com, Ring of Honor: Randy Moss', url: 'https://vikings.com/news/ring-of-honor-randy-moss' }
      ]
    },
    {
      id: 'super-bowls',
      tier: 1,
      question: 'How many Super Bowls did the Vikings play in during the 1970s?',
      options: ['Two', 'Three', 'Four', 'Five'],
      answer: 'Four',
      fact: 'They lost all four: to Kansas City, Miami, Pittsburgh and Oakland.',
      sources: [
        { name: 'Sports Illustrated, Vikings Super Bowl appearances', url: 'https://www.si.com/nfl/2018/01/08/minnesota-vikings-super-bowl-appearances' },
        { name: 'Star Tribune, the four Super Bowl losses', url: 'https://www.startribune.com/article/472530553' }
      ]
    },

    // Tier 2: Famous eras
    {
      id: 'miracle',
      tier: 2,
      question: 'Who caught the last-second touchdown known as the Minneapolis Miracle?',
      options: ['Adam Thielen', 'Stefon Diggs', 'Kyle Rudolph', 'Laquon Treadwell'],
      answer: 'Stefon Diggs',
      fact: 'Case Keenum\u2019s 61-yard touchdown pass beat New Orleans 29\u201324 in a January 2018 playoff game.',
      sources: [
        { name: 'NFL.com, Diggs\u2019 last-second touchdown', url: 'https://www.nfl.com/news/stefon-diggs-last-second-td-caps-vikings-wild-win-0ap3000000906708' },
        { name: 'ESPN, game recap', url: 'https://www.espn.com/nfl/recap/_/gameId/400999180' }
      ]
    },
    {
      id: 'nfc-1998',
      tier: 2,
      question: 'The 1998 Vikings went 15 and 1. Which team knocked them out in the NFC Championship Game?',
      options: ['Green Bay Packers', 'Dallas Cowboys', 'San Francisco 49ers', 'Atlanta Falcons'],
      answer: 'Atlanta Falcons',
      fact: 'Kicker Gary Anderson, perfect all regular season, missed late in the game, and Atlanta won 30\u201327 in overtime.',
      sources: [
        { name: 'NFL.com, the 1998 NFC Championship', url: 'https://www.nfl.com/news/1998-nfc-championship-09000d5d8060961f' },
        { name: 'ESPN, Vikings timeline', url: 'https://www.espn.com/nfl/s/timeline/vikings/1.html' }
      ]
    },
    {
      id: 'peterson',
      tier: 2,
      question: 'In 2007, rookie Adrian Peterson set an NFL record for rushing yards in one game. How many?',
      options: ['276', '296', '316', '336'],
      answer: '296',
      fact: 'He had only 43 yards at halftime against San Diego, then ran for 253 in the second half.',
      sources: [
        { name: 'Pro Football Hall of Fame, Peterson sets rushing mark', url: 'https://profootballhof.com/news/peterson-sets-rushing-mark' },
        { name: 'Pro Football Reference, single-game rushing leaders', url: 'https://www.pro-football-reference.com/leaders/rush_yds_single_game.htm' }
      ]
    },
    {
      id: 'page',
      tier: 2,
      question: 'After football, Hall of Famer Alan Page went on to serve as what?',
      options: ['Minnesota Supreme Court justice', 'Mayor of Minneapolis', 'United States senator', 'University of Minnesota president'],
      answer: 'Minnesota Supreme Court justice',
      fact: 'Page was also the first defensive player named the NFL\u2019s Most Valuable Player, in 1971.',
      sources: [
        { name: 'Pro Football Hall of Fame, Alan Page', url: 'https://www.profootballhof.com/players/alan-page/' },
        { name: 'Vikings.com, Hall of Famer: Alan Page', url: 'https://vikings.com/news/hall-of-famer-alan-page' },
        { name: 'Hall of Fame, Page\u2019s career highlights', url: 'https://www.profootballhof.com/players/alan-page/highlights/' }
      ]
    },
    {
      id: 'walker',
      tier: 2,
      question: 'In 1989 the Vikings made a blockbuster trade for Herschel Walker. Which team sent him?',
      options: ['New York Giants', 'Philadelphia Eagles', 'Dallas Cowboys', 'Houston Oilers'],
      answer: 'Dallas Cowboys',
      fact: 'The Hall of Fame calls it the largest trade in NFL history, and Dallas used the draft picks to help build a dynasty.',
      sources: [
        { name: 'Pro Football Hall of Fame, the NFL\u2019s largest trade', url: 'https://profootballhof.com/news/the-nfl-s-largest-trade' },
        { name: 'NFL.com, boon for Cowboys, bust for Vikings', url: 'https://www.nfl.com/news/herschel-walker-trade-boon-for-cowboys-bust-for-vikings-0ap3000000407775' }
      ]
    },

    // Tier 3: Deep cuts
    {
      id: 'first-coach',
      tier: 3,
      question: 'Who coached the Vikings before Bud Grant?',
      options: ['Jerry Burns', 'Les Steckel', 'Jim Finks', 'Norm Van Brocklin'],
      answer: 'Norm Van Brocklin',
      fact: 'Van Brocklin was the team\u2019s first head coach, hired in January 1961. Grant took over in March 1967.',
      sources: [
        { name: 'Vikings.com, franchise timeline', url: 'https://www.vikings.com/history/franchise-timeline' },
        { name: 'Pro Football Hall of Fame, Vikings team history', url: 'https://profootballhof.com/teams/minnesota-vikings/team-history' }
      ]
    },
    {
      id: 'wrong-way',
      tier: 3,
      question: 'In 1964, Jim Marshall picked up a fumble and ran 66 yards the wrong way. Who were the Vikings playing?',
      options: ['San Francisco 49ers', 'Chicago Bears', 'Los Angeles Rams', 'Detroit Lions'],
      answer: 'San Francisco 49ers',
      fact: 'The run gave San Francisco a safety, but the Vikings still won 27\u201322.',
      sources: [
        { name: 'ESPN Classic, Marshall runs it back the wrong way', url: 'https://www.espn.com/classic/s/moment001025marshall.html' },
        { name: 'Pro Football Hall of Fame, Oops', url: 'https://profootballhof.com/news/oops' }
      ]
    },
    {
      id: 'kapp',
      tier: 3,
      question: 'Which Vikings quarterback threw seven touchdown passes in one game in 1969?',
      options: ['Fran Tarkenton', 'Gary Cuozzo', 'Joe Kapp', 'Bob Lee'],
      answer: 'Joe Kapp',
      fact: 'Kapp tied the NFL record in a 52\u201314 win over the Baltimore Colts.',
      sources: [
        { name: 'Pro Football Hall of Fame, seven touchdown passes in a game', url: 'https://www.profootballhof.com/football-history/seven-td-passes-in-a-game/' },
        { name: 'Pro Football Reference, box score', url: 'https://www.pro-football-reference.com/boxscores/196909280min.htm' },
        { name: 'Vikings.com, Joe Kapp', url: 'https://www.vikings.com/news/joe-kapp-quarterback-mourn-passing' }
      ]
    },
    {
      id: 'nerf',
      tier: 3,
      question: 'Longtime Vikings kicker Fred Cox helped invent which toy?',
      options: ['The Frisbee', 'The Nerf football', 'The Wiffle ball', 'The Super Ball'],
      answer: 'The Nerf football',
      fact: 'Cox also scored 1,365 points for the Vikings, all between 1963 and 1977.',
      sources: [
        { name: 'Vikings.com, Fred Cox', url: 'https://www.vikings.com/news/vikings-mourn-passing-of-legendary-kicker-nerf-football-inventor-fred-cox' },
        { name: 'ESPN, Fred Cox', url: 'https://www.espn.com/nfl/story/_/id/28132640' },
        { name: 'MPR News, Fred Cox', url: 'https://www.mprnews.org/story/2019/11/21/fred-cox-former-vikings-kicker-dies-at-age-80' }
      ]
    },
    {
      id: 'first-game',
      tier: 3,
      question: 'In what city did the Vikings play their very first game, a 1961 preseason game?',
      options: ['Sioux Falls, South Dakota', 'Fargo, North Dakota', 'Duluth, Minnesota', 'Des Moines, Iowa'],
      answer: 'Sioux Falls, South Dakota',
      fact: 'They lost to the Dallas Cowboys, 38\u201313, on August 5, 1961.',
      sources: [
        { name: 'Vikings.com, team timeline', url: 'https://www.vikings.com/team/legends/timeline' },
        { name: 'MNopedia, Minnesota Vikings', url: 'https://www.mnhs.org/mnopedia/search/index/group/minnesota-vikings' }
      ]
    }
  ]
};
