import { LightningElement, track } from 'lwc';

const VIDEOS = [
    {
        id: 'v1',
        title: 'Build a full stack app from zero',
        channel: 'Code Current',
        channelInitials: 'CC',
        topic: 'Development',
        views: '1.4M',
        age: '2 days ago',
        duration: '18:42',
        subscribers: '820K',
        likes: 34000,
        hue: 'blue',
        tags: ['coding', 'javascript', 'full stack', 'app'],
        isMature: false
    },
    {
        id: 'v2',
        title: 'Live music desk session',
        channel: 'Northline Audio',
        channelInitials: 'NA',
        topic: 'Music',
        views: '892K',
        age: '5 hours ago',
        duration: '24:10',
        subscribers: '1.2M',
        likes: 21000,
        hue: 'rose',
        tags: ['music', 'live', 'studio', 'audio'],
        isMature: false
    },
    {
        id: 'v3',
        title: 'Independent film trailer breakdown',
        channel: 'Frame Lab',
        channelInitials: 'FL',
        topic: 'Movies',
        views: '410K',
        age: '1 week ago',
        duration: '12:35',
        subscribers: '540K',
        likes: 13000,
        hue: 'amber',
        tags: ['film', 'movie', 'trailer', 'director'],
        isMature: true
    },
    {
        id: 'v4',
        title: 'Street food tour at midnight',
        channel: 'Table Miles',
        channelInitials: 'TM',
        topic: 'Food',
        views: '2.1M',
        age: '3 weeks ago',
        duration: '31:08',
        subscribers: '2.4M',
        likes: 72000,
        hue: 'green',
        tags: ['food', 'travel', 'street food', 'night'],
        isMature: false
    },
    {
        id: 'v5',
        title: 'Championship final highlights',
        channel: 'Match Room',
        channelInitials: 'MR',
        topic: 'Sports',
        views: '4.8M',
        age: '10 hours ago',
        duration: '9:26',
        subscribers: '5.7M',
        likes: 108000,
        hue: 'teal',
        tags: ['sports', 'final', 'highlights', 'match'],
        isMature: false
    },
    {
        id: 'v6',
        title: 'Security research: dark web scams explained',
        channel: 'Risk Review',
        channelInitials: 'RR',
        topic: 'Learning',
        views: '620K',
        age: '4 days ago',
        duration: '21:44',
        subscribers: '980K',
        likes: 27000,
        hue: 'violet',
        tags: ['security', 'research', 'scams', 'internet safety'],
        isMature: true
    },
    {
        id: 'v7',
        title: 'Relaxing productivity setup for creators',
        channel: 'Desk Flow',
        channelInitials: 'DF',
        topic: 'Lifestyle',
        views: '730K',
        age: '6 days ago',
        duration: '15:02',
        subscribers: '310K',
        likes: 18000,
        hue: 'sky',
        tags: ['desk', 'creator', 'setup', 'productivity'],
        isMature: false
    },
    {
        id: 'v8',
        title: 'Breaking down the latest phone cameras',
        channel: 'Pixel Bench',
        channelInitials: 'PB',
        topic: 'Technology',
        views: '1.9M',
        age: '1 day ago',
        duration: '20:19',
        subscribers: '1.8M',
        likes: 56000,
        hue: 'indigo',
        tags: ['phone', 'camera', 'technology', 'review'],
        isMature: false
    }
];

const COMMENTS = [
    { id: 'c1', author: 'Maya', initials: 'MA', body: 'The pacing here is excellent. Saved this one.' },
    { id: 'c2', author: 'Arun', initials: 'AR', body: 'The chapter flow makes it easy to follow.' }
];

export default class StreamStudio extends LightningElement {
    @track currentUser = null;
    @track selectedVideoId = null;
    @track searchTerm = '';
    @track selectedTopic = 'All';
    @track activeView = 'Home';
    @track subscribedChannels = [];
    @track followedChannelNames = [];
    @track likedVideos = [];
    @track savedVideos = [];
    @track comments = COMMENTS;
    @track draftComment = '';
    @track showLoginModal = false;
    @track showProfileMenu = false;
    @track sidebarOpen = true;
    @track noticeText = '';
    @track loginEmail = '';
    @track loginName = '';
    @track birthDate = '';
    @track loginError = '';

    get isLoggedIn() {
        return Boolean(this.currentUser);
    }

    get showNotice() {
        return Boolean(this.noticeText);
    }

    get notificationCount() {
        return this.isLoggedIn ? 3 : 0;
    }

    get userInitials() {
        if (!this.currentUser) {
            return 'G';
        }
        return this.initialsFor(this.currentUser.name || this.currentUser.email);
    }

    get userInitialsOrGuest() {
        return this.isLoggedIn ? this.userInitials : 'GU';
    }

    get ageStatus() {
        if (!this.currentUser?.birthDate) {
            return 'Age not verified';
        }
        return this.isAdult ? 'Age verified: 18+' : 'Age verified: under 18';
    }

    get isAdult() {
        if (!this.currentUser?.birthDate) {
            return false;
        }
        return this.calculateAge(this.currentUser.birthDate) >= 18;
    }

    get topics() {
        const topicNames = ['All', 'Development', 'Music', 'Movies', 'Food', 'Sports', 'Technology', 'Learning', 'Lifestyle'];
        return topicNames.map((topic) => ({
            name: topic,
            className: topic === this.selectedTopic ? 'topic-chip active' : 'topic-chip'
        }));
    }

    get sidebarClass() {
        return this.sidebarOpen ? 'sidebar open' : 'sidebar';
    }

    get feedTitle() {
        if (this.activeView === 'Subscriptions') {
            return 'Subscriptions';
        }
        if (this.searchTerm) {
            return `Search results for "${this.searchTerm}"`;
        }
        return `${this.selectedTopic} videos`;
    }

    get feedSubtitle() {
        if (this.activeView === 'Subscriptions') {
            return 'Videos from channels you subscribe to and follow.';
        }
        return 'Fresh videos, live-style cards, mature content gates, and channel actions in one place.';
    }

    get selectedVideo() {
        const video = VIDEOS.find((item) => item.id === this.selectedVideoId);
        if (!video) {
            return null;
        }
        return this.decorateVideo(video);
    }

    get canWatchSelected() {
        if (!this.selectedVideo) {
            return true;
        }
        return !this.selectedVideo.isMature || (this.isLoggedIn && this.isAdult);
    }

    get playerClass() {
        return this.canWatchSelected ? 'player-card' : 'player-card locked';
    }

    get filteredVideos() {
        const term = this.searchTerm.trim().toLowerCase();
        return VIDEOS.filter((video) => {
            const matchesTopic = this.selectedTopic === 'All' || video.topic === this.selectedTopic;
            const matchesView =
                this.activeView !== 'Subscriptions' ||
                this.subscribedChannels.includes(video.channel) ||
                this.followedChannelNames.includes(video.channel);
            const matchesSearch =
                !term ||
                [video.title, video.channel, video.topic, ...video.tags]
                    .join(' ')
                    .toLowerCase()
                    .includes(term);
            return matchesTopic && matchesView && matchesSearch;
        }).map((video) => this.decorateVideo(video));
    }

    get relatedVideos() {
        return VIDEOS.filter((video) => video.id !== this.selectedVideoId)
            .slice(0, 6)
            .map((video) => this.decorateVideo(video));
    }

    get followedChannels() {
        return this.followedChannelNames.map((name) => ({
            id: name.replace(/\s+/g, '-').toLowerCase(),
            name,
            initials: this.initialsFor(name)
        }));
    }

    get activeComments() {
        return this.comments;
    }

    get commentCount() {
        return this.comments.length;
    }

    get likeButtonClass() {
        return this.selectedVideo && this.likedVideos.includes(this.selectedVideo.id)
            ? 'pill-action selected'
            : 'pill-action';
    }

    get saveButtonClass() {
        return this.selectedVideo && this.savedVideos.includes(this.selectedVideo.id)
            ? 'pill-action selected'
            : 'pill-action';
    }

    get subscribeButtonClass() {
        return this.selectedVideo && this.subscribedChannels.includes(this.selectedVideo.channel)
            ? 'subscribe-button active'
            : 'subscribe-button';
    }

    get followButtonClass() {
        return this.selectedVideo && this.followedChannelNames.includes(this.selectedVideo.channel)
            ? 'follow-button active'
            : 'follow-button';
    }

    get homeNavClass() {
        return this.navClass('Home');
    }

    get shortsNavClass() {
        return this.navClass('Shorts');
    }

    get subscriptionsNavClass() {
        return this.navClass('Subscriptions');
    }

    get libraryNavClass() {
        return this.navClass('Library');
    }

    get historyNavClass() {
        return this.navClass('History');
    }

    navClass(view) {
        return this.activeView === view ? 'nav-item active' : 'nav-item';
    }

    decorateVideo(video) {
        const isSubscribed = this.subscribedChannels.includes(video.channel);
        const isFollowed = this.followedChannelNames.includes(video.channel);
        return {
            ...video,
            thumbnailClass: `thumbnail ${video.hue}`,
            subscribeClass: isSubscribed ? 'mini-action active' : 'mini-action',
            followClass: isFollowed ? 'mini-action active' : 'mini-action',
            subscribeLabel: isSubscribed ? 'Subscribed' : 'Subscribe',
            followLabel: isFollowed ? 'Following' : 'Follow'
        };
    }

    handleSearchInput(event) {
        this.searchTerm = event.target.value;
        this.selectedVideoId = null;
    }

    handleSearchSubmit(event) {
        event.preventDefault();
        this.selectedVideoId = null;
        this.activeView = 'Home';
        this.noticeText = this.searchTerm ? `Showing results for "${this.searchTerm}".` : '';
    }

    selectTopic(event) {
        this.selectedTopic = event.currentTarget.dataset.topic;
        this.selectedVideoId = null;
        this.activeView = 'Home';
    }

    selectVideo(event) {
        const videoId = event.currentTarget.dataset.id;
        const video = VIDEOS.find((item) => item.id === videoId);
        this.selectedVideoId = videoId;
        if (video?.isMature && !this.canWatchSelected) {
            this.noticeText = 'This mature video is locked until age verification is complete.';
        }
    }

    changeView(event) {
        this.activeView = event.currentTarget.dataset.view;
        this.selectedVideoId = null;
        if (this.activeView === 'Shorts') {
            this.noticeText = 'Shorts view is filtered into quick-watch videos.';
        }
    }

    filterByChannel(event) {
        this.searchTerm = event.currentTarget.dataset.channel;
        this.selectedVideoId = null;
        this.activeView = 'Home';
    }

    toggleSubscribe(event) {
        if (!this.requireLogin('Sign in to subscribe to channels.')) {
            return;
        }
        const channel = event.currentTarget.dataset.channel;
        this.subscribedChannels = this.toggleListValue(this.subscribedChannels, channel);
    }

    toggleFollow(event) {
        if (!this.requireLogin('Sign in to follow creators.')) {
            return;
        }
        const channel = event.currentTarget.dataset.channel;
        this.followedChannelNames = this.toggleListValue(this.followedChannelNames, channel);
    }

    toggleLike() {
        if (!this.requireLogin('Sign in to like videos.')) {
            return;
        }
        this.likedVideos = this.toggleListValue(this.likedVideos, this.selectedVideo.id);
    }

    toggleSave() {
        if (!this.requireLogin('Sign in to save videos.')) {
            return;
        }
        this.savedVideos = this.toggleListValue(this.savedVideos, this.selectedVideo.id);
    }

    addComment() {
        if (!this.requireLogin('Sign in to comment.')) {
            return;
        }
        const body = this.draftComment.trim();
        if (!body) {
            return;
        }
        this.comments = [
            {
                id: `comment-${Date.now()}`,
                author: this.currentUser.name,
                initials: this.userInitials,
                body
            },
            ...this.comments
        ];
        this.draftComment = '';
    }

    handleCommentInput(event) {
        this.draftComment = event.target.value;
    }

    openLogin() {
        this.showLoginModal = true;
        this.showProfileMenu = false;
        this.loginError = '';
    }

    closeLogin() {
        this.showLoginModal = false;
    }

    openAgeVerification() {
        this.openLogin();
        this.noticeText = 'Add your date of birth to unlock age-restricted videos when eligible.';
    }

    loginWithGoogle() {
        this.loginName = this.loginName || 'Google User';
        this.loginEmail = this.loginEmail || 'google.user@example.com';
        this.completeLogin('Google');
    }

    loginWithEmail() {
        this.completeLogin('Email');
    }

    completeLogin(provider) {
        if (!this.loginEmail || !this.loginEmail.includes('@')) {
            this.loginError = 'Enter a valid email address.';
            return;
        }
        if (!this.loginName) {
            this.loginError = 'Enter a display name.';
            return;
        }
        this.currentUser = {
            name: this.loginName,
            email: this.loginEmail,
            provider,
            birthDate: this.birthDate
        };
        this.showLoginModal = false;
        this.loginError = '';
        this.noticeText = `Signed in as ${this.currentUser.name}.`;
    }

    handleLoginEmail(event) {
        this.loginEmail = event.target.value;
    }

    handleLoginName(event) {
        this.loginName = event.target.value;
    }

    handleBirthDate(event) {
        this.birthDate = event.target.value;
    }

    toggleProfileMenu() {
        this.showProfileMenu = !this.showProfileMenu;
    }

    logout() {
        this.currentUser = null;
        this.showProfileMenu = false;
        this.noticeText = 'Signed out.';
    }

    toggleSidebar() {
        this.sidebarOpen = !this.sidebarOpen;
    }

    clearNotice() {
        this.noticeText = '';
    }

    shareVideo() {
        this.noticeText = 'Share link copied for this video.';
    }

    startVoiceSearch() {
        this.noticeText = 'Voice search is ready for browser integration.';
    }

    openUploadPanel() {
        this.noticeText = this.isLoggedIn ? 'Creator upload tools are ready.' : 'Sign in before creating content.';
        if (!this.isLoggedIn) {
            this.openLogin();
        }
    }

    openNotifications() {
        this.noticeText = this.isLoggedIn ? 'You have 3 creator updates.' : 'Sign in to see notifications.';
    }

    requireLogin(message) {
        if (this.isLoggedIn) {
            return true;
        }
        this.noticeText = message;
        this.openLogin();
        return false;
    }

    toggleListValue(list, value) {
        return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
    }

    initialsFor(value) {
        return value
            .split(/[\s@.]+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0].toUpperCase())
            .join('');
    }

    calculateAge(dateValue) {
        const birth = new Date(dateValue);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const monthDelta = today.getMonth() - birth.getMonth();
        if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < birth.getDate())) {
            age -= 1;
        }
        return age;
    }
}
