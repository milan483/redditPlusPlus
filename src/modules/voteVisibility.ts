import { CustomCSS } from './customCSS';
import { settings } from './settings/settings';

import commentStyle from './commentVoteVisibility.less';
import style from './voteVisibility.less';

const voteCss = new CustomCSS();
const commentVoteCss = new CustomCSS();

if (settings.HIDE_VOTES.isEnabled()) {
    voteCss.addStyle(style);
    voteCss.register(document);

    commentVoteCss.addStyle(commentStyle);
}

export function registerPostVoteStyles(root: ShadowRoot) {
    if (settings.HIDE_VOTES.isDisabled()) return;

    voteCss.register(root);
}

export function registerCommentVoteStyles(root: ShadowRoot) {
    if (settings.HIDE_VOTES.isDisabled()) return;

    voteCss.register(root);
    commentVoteCss.register(root);
}
