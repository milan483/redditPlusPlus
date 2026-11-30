const { author, repository, version } = require('../package.json');

module.exports = {
    name: {
        $: 'Reddit++ (Vote Hidden Fork)',
        ru: 'Reddit++ (Vote Hidden Fork)'
    },
    description: {
        $: 'Enhance Reddit with customizable UI improvements. This fork hides post, comment, Recent Posts, and profile Overview vote scores by default while keeping voting controls visible and interactive.',
        ru: 'Улучшения интерфейса Reddit с гибкими настройками. Эта версия скрывает оценки постов, комментариев, недавних публикаций и обзора профиля, сохраняя видимость и работу кнопок голосования.'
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
