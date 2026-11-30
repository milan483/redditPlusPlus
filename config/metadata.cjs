const { author, repository, version } = require('../package.json');

module.exports = {
    name: {
        $: 'Reddit++ (Vote Hidden Fork)',
        ru: 'Reddit++ (Vote Hidden Fork)'
    },
    description: {
        $: 'Enhance Reddit with customizable UI improvements. This fork also hides vote controls and score counts by default while keeping voting interactive.',
        ru: 'Улучшения интерфейса Reddit с гибкими настройками. Эта версия также скрывает кнопки голосования и оценки, сохраняя возможность голосовать.'
    },
    namespace: 'RedditPlusPlus-VoteHidden',
    version: version,
    author: author,
    require: [],
    icon: 'https://raw.githubusercontent.com/milan483/redditPlusPlus/main/public/icon/redditPlusPlusIcon.png',
    source: repository.url,
    license: 'MIT',
    match: ['*://*.reddit.com/*'],
    grant: ['unsafeWindow', 'GM_getValue', 'GM_setValue', 'GM_deleteValue'],
    'run-at': 'document-start'
};
