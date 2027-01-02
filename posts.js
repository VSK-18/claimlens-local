// Made-up posts for the Practice page. The places and events are invented, so leave out
// real people, companies and news.
//
// The page works out the warning signs with findFlags, so there are no answers here.
// test/posts.test.js checks that every post has a sign, except the last two.
(function (root) {
  const POSTS = [
    'BREAKING: Officials confirm the Larkfield bridge will close on 3 March. Share this before it gets taken down!',
    'Everyone knows that cold showers cure headaches. My neighbour takes one each morning and has never been ill.',
    'A new study found that chewing mint leaves improves memory by 35%.',
    'Pinebrook has the lowest bus fares in the region. A ticket there is cheaper than a cup of tea.',
    "You won't believe what this one trick does to an old phone battery! It doubles the charge every night.",
    'The school kitchen in Oakmere served 1,200 lunches last week, more meals than any other school in the county.',
    'Experts say the old mill in Fernley is completely safe.',
    'Eating dinner early leads to better sleep, and it works for everyone.',
    'The library on Harbour Street opened in 1962 and closes for repairs in June.',
    "They don't want you to know this: parking in Eastmoor was free until last year. Repost so that all your friends see it.",
    // No signs in these two. A round always shows one of them.
    'The village market is on the green beside the church. Stalls sell bread, honey and plants.',
    'Our walking group meets at the park gate. Bring a coat and a bottle of water.'
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = POSTS;
  else root.ClaimLensPosts = POSTS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
