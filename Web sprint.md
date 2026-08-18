cohortpccoe.in is much bigger than just a "social media website." It is essentially a **college social network \+ community platform \+ messaging \+ campus utility platform**.

And **yes, Agora is a very good choice for the messaging part**, especially for a hackathon. Agora's current Chat SDK supports 1-to-1/group/community messaging, rich media, offline messaging, message recall/delete, read receipts, presence, typing indicators and push notifications. ([Agora](https://www.agora.io/en/products/chat/?utm_source=chatgpt.com))

## **1\. Complete feature breakdown**

Based on the screens you provided, I would divide the clone into these modules:

---

# **A. Authentication & User System**

### **1\. Student authentication**

* Student registration/login  
* College email-based authentication  
* Email verification  
* Login/logout  
* Session management  
* Forgot/reset password  
* Protected dashboard

### **2\. Student profile**

Each student should have:

* Name  
* Username/handle  
* Profile photo  
* Department  
* Year  
* Division  
* College information  
* Bio  
* Interests  
* Skills  
* Social links  
* Connection/friend count  
* Followers/following  
* Activity/posts

### **3\. Profile actions**

* View profile  
* Follow  
* Unfollow  
* Send connection request  
* Accept/reject connection  
* Message  
* View mutual connections  
* View user's posts/activity

---

# **B. Main Dashboard / Home**

Your `/home` screen is basically the social feed.

### **Post creation**

User can:

* Create text post  
* Attach image  
* Attach files  
* Mention `@users`  
* Mention communities  
* Cancel draft  
* Publish post

Example:

> What's on your mind?

### **Feed**

Display:

* Profile picture  
* Name  
* Username  
* Timestamp  
* Post content  
* Attachments  
* External links  
* Like count  
* Reply count  
* Share/source  
* Comments/replies

### **Post interactions**

* Like/unlike  
* Reply  
* Comment  
* Share  
* Open attached link  
* Mention another user  
* Delete own post  
* Edit own post

### **Real-time aspect**

Ideally:

New post  
New comment  
New like  
New reply

can update without refreshing.

---

# **C. Communities**

This is one of the major modules.

Your screenshot shows communities such as:

* Institution's Innovation Council  
* Institutional Social Responsibility  
* International Relations Cell  
* National Service Scheme  
* Google Developer Groups  
* Higher Studies clubs  
* etc.

### **Community discovery**

Users can:

* Browse communities  
* Search communities  
* Filter by department  
* View community details  
* See member count  
* Subscribe/follow community  
* Join community  
* Leave community

### **Community page**

Should contain:

* Community name  
* Logo  
* Cover image  
* Username/handle  
* Description  
* Member count  
* Posts  
* Events  
* Announcements  
* Community notifications

### **Community subscriptions**

The screenshot has:

> Subscribe All

So users should be able to:

* Subscribe to one community  
* Subscribe to all communities  
* Unsubscribe  
* Receive notifications for subscribed communities

---

# **D. Network / Friends**

Your `/network` screen is for discovering students and building connections.

### **Discovery**

* Discover students  
* Search students  
* Filter students  
* View profiles  
* Find alumni

### **Connection system**

Similar to LinkedIn/Facebook:

Send request  
       ↓  
Pending  
       ↓  
Accepted  
       ↓  
Connection

Actions:

* Connect  
* Accept  
* Reject  
* Remove connection  
* Follow  
* Unfollow  
* Message

### **Alumni Connect**

This is specifically visible in your UI.

Could allow:

* Alumni directory  
* Search alumni  
* Alumni profiles  
* Connect with alumni  
* Message alumni  
* Filter by graduation year/department

---

# **E. Connect — Messaging**

This is the most important part regarding your question.

The screenshot explicitly says:

> **Encrypted chats for cohort users**

and:

> **Messages auto-disappear 30 seconds after read.**

So your messaging module needs:

### **Basic messaging**

* 1-to-1 chat  
* Conversation list  
* Search users/conversations  
* Send text  
* Receive messages in real time  
* Message timestamps  
* Unread count  
* Last message preview

### **Real-time features**

* Typing indicator  
* Online/offline status  
* Read status  
* New message notification  
* Instant message delivery

### **Message features**

Potentially:

* Emoji  
* Images  
* Files  
* Voice notes  
* Links  
* Message deletion  
* Message recall  
* Read receipts

Agora officially supports rich media messages, offline messaging, recall/delete, read receipts, presence and typing indicators. ([Agora](https://www.agora.io/en/products/chat/?utm_source=chatgpt.com))

### **Disappearing messages**

For this particular clone:

A sends message  
       ↓  
B receives message  
       ↓  
B opens/reads message  
       ↓  
30-second timer starts  
       ↓  
Message disappears

You can implement this at the application layer.

---

# **F. Important: Can Agora handle this?**

## **Yes — use Agora Chat, not Agora Video/RTC.**

There are multiple Agora products.

For your use case:

**Use Agora Chat SDK.**

[Agora Real-Time Chat](https://www.agora.io/en/products/chat/?utm_source=chatgpt.com)

Agora specifically supports:

1-to-1 messaging  
Group messaging  
Community channels  
Rich media  
Offline messages  
Read receipts  
Typing indicators  
Presence  
Push notifications  
Message recall/delete  
Message history

([Agora](https://www.agora.io/en/products/chat/?utm_source=chatgpt.com))

So your architecture can be:

                  YOUR PLATFORM  
                         │  
             ┌───────────┴───────────┐  
             │                       │  
         Supabase                 Agora  
             │                       │  
       PostgreSQL                Chat SDK  
             │                       │  
       User profiles              Messages  
       Communities                Realtime  
       Posts                      Typing  
       Friends                    Presence  
       Events                     Read receipts  
       Calendar  
       Notifications

This is actually **better for your hackathon** than building WebSockets yourself.

---

# **G. But one important point about "Encrypted Chat"**

Be careful with the word **encrypted**.

Agora provides TLS/SSL protection for data in transit and encrypted file storage. ([Agora](https://www.agora.io/en/products/chat/?utm_source=chatgpt.com))

That is **not the same thing as true end-to-end encryption (E2EE)**.

If the judges specifically ask:

> "Is this end-to-end encrypted?"

then you need additional client-side encryption/key management.

For a hackathon MVP, I would present it as:

> **Secure real-time messaging with encrypted transport and disappearing messages.**

Don't claim E2EE unless you actually implement it.

---

# **H. XD — Personalized Content Feed**

This is an interesting feature.

The user selects interests:

Memes  
Science  
Tech  
Education  
Startups  
Code  
Space  
Campus  
Fitness  
Art  
Movies  
Music  
Business  
Psych  
News  
Facts

Then:

> **Pick your vibe. We'll curate your feed.**

### **Interest selection**

Users can select multiple interests.

Example:

User  
 ↓  
Selects:  
Tech  
Code  
Startups  
Space  
 ↓  
Preference profile  
 ↓  
Personalized feed

### **Feed generation**

For hackathon MVP, don't build a complicated ML recommendation engine.

Use:

interest matching  
\+  
post categories  
\+  
engagement score  
\+  
recency

Example:

score \=  
interest\_match  
\+ likes  
\+ comments  
\+ recency

Later you can replace this with an ML recommendation model.

---

# **I. XD Scrolling Feed**

After selecting interests, the screenshot shows a vertical content experience.

Features:

* Full-screen content  
* Vertical scrolling  
* Category indicator  
* Like  
* Share  
* Source  
* Refresh  
* Content preferences  
* Next/previous content

This is basically a **college-specific short-form content discovery feed**.

---

# **J. Map**

The `/maps` module is particularly interesting.

Screenshot shows:

> **Interactive internal campus map for PCCOE.**

But it also shows the surrounding area.

### **Map features**

* Interactive map  
* Campus buildings  
* Student locations  
* Community locations  
* Places  
* Food outlets  
* Medical stores  
* Hostels  
* Bus stops  
* Important landmarks

### **User markers**

Students appear as:

* Profile images  
* Colored markers  
* Location markers

### **Social map**

Potential functionality:

Student A  
     │  
     ├── Location  
     │  
     └── Friends nearby

Potentially:

> "3 friends are nearby."

This could become a strong hackathon feature.

### **Privacy consideration**

Don't expose exact student locations by default.

Use:

* opt-in location sharing  
* approximate location  
* temporary location sharing  
* disable location sharing

---

# **K. Calendar**

Your `/calendar` screen provides an academic calendar.

### **Calendar**

* Monthly view  
* Previous month  
* Next month  
* Current date  
* Events  
* Academic events  
* Examinations  
* Results  
* Important dates

Example:

August 2026

3   Red Channel Examination

5   Red Channel Result

18  Today

### **Event details**

Each event could have:

* Title  
* Date  
* Time  
* Description  
* Location  
* Category  
* Reminder

---

# **L. Arcade**

This is another separate module.

Screenshot shows:

### **Games**

* Chess  
* Tic-Tac-Toe  
* Sudoku  
* More games

### **Chess**

Your screenshot specifically has:

* Chessboard  
* White/Black selection  
* Player turn  
* Reset board  
* AI opponent

So:

Player  
  ↓  
Select White/Black  
  ↓  
Play  
  ↓  
AI move  
  ↓  
Continue

For a hackathon, use an existing chess engine/library instead of implementing chess logic from scratch.

### **Tic-Tac-Toe**

* Player vs AI  
* Board  
* Turn management  
* Win detection  
* Draw detection  
* Reset

### **Sudoku**

* 9×9 board  
* Puzzle generation  
* Input  
* Validation  
* Reset  
* Completion

---

# **M. HeadsUp — Notifications**

The screenshot shows:

> **Your personalized notifications, recommendations, and updates.**

This is the notification center.

### **Notification types**

#### **People**

You may know @darsh25

#### **Social**

* Someone followed you  
* Connection request  
* Connection accepted  
* Someone mentioned you  
* Someone replied to your post

#### **Communities**

* New community post  
* Community announcement  
* Event reminder  
* Community invitation

#### **Messaging**

* New message  
* Unread message

#### **System**

* Important college announcement  
* Academic update

### **Actions**

* View  
* Mark read  
* Mark all as read

---

# **N. Global Search**

Every screenshot has:

> **Search cohort...**

This should be a global search.

Search across:

Students  
Communities  
Posts  
Events  
Announcements

Example:

Search: "Google"

Results:

People  
Communities  
Posts  
Events

Also visible is:

> `⌘ K`

So you can implement a keyboard shortcut:

Ctrl \+ K

on Windows/Linux and:

Cmd \+ K

on Mac.

---

# **O. Right Sidebar**

The right sidebar is persistent across almost every page.

It contains:

### **Communities**

* Recommended communities  
* Community names  
* Navigate to community

### **Friends**

* Friend list  
* Avatar  
* Name  
* Username  
* Online status potentially

### **Connect**

Suggested people:

C157\_Shravan Kolhe  
FELINA MATHEW  
SHUJA MIRZA

Actions:

* View profile  
* Connect  
* Message

This sidebar can be a reusable component:

\<RightSidebar /\>  
---

# **P. Contact Us**

The contact page includes:

### **Contact form**

Fields:

* Name  
* Email  
* Message

### **CAPTCHA**

The screenshot uses:

> hCaptcha

### **Submit**

* Send Message  
* Validation  
* Success/error state

### **Team section**

> **Meet the Team**

with:

* Profile photos  
* Names  
* Roles  
* Contact/social links

---

# **Q. Dark Mode**

Visible in the sidebar:

> Dark mode

So the application should support:

Light Mode  
Dark Mode

And ideally:

System preference

Persist the user's selection.

---

# **R. AI Assistant**

There is a floating AI button visible on most screens.

That can be:

> **Cohort AI Assistant**

Potential uses:

* Search campus information  
* Find communities  
* Find events  
* Answer academic questions  
* Find students/clubs  
* Campus navigation  
* Explain college policies

For the hackathon, you could connect it to an LLM \+ your database.

For example:

User:  
"When is the next exam?"

AI  
 ↓  
Calendar DB  
 ↓  
"Your next exam is..."

This would be a **very good hackathon differentiator**.

---

# **S. UI/UX System**

Across all screenshots there is a consistent design system.

### **Layout**

┌──────────────┬─────────────────────────┬───────────────┐  
│              │                         │               │  
│ Left Sidebar │      Main Content       │ Right Sidebar │  
│              │                         │               │  
│              │                         │               │  
└──────────────┴─────────────────────────┴───────────────┘

### **Components**

You should make reusable components for:

* Sidebar  
* RightSidebar  
* SearchBar  
* UserAvatar  
* UserCard  
* CommunityCard  
* PostCard  
* NotificationCard  
* MessageBubble  
* Calendar  
* Modal  
* Button  
* Dropdown  
* Toast  
* Loading skeleton  
* Empty state

This will save a **huge amount of development time**.

---

# **Overall feature architecture**

I'd represent your complete clone like this:

COHORT PCCOE CLONE  
│  
├── Authentication  
│  
├── Home  
│   ├── Feed  
│   ├── Create Post  
│   ├── Like  
│   ├── Comment  
│   ├── Share  
│   └── Mentions  
│  
├── Communities  
│   ├── Discover  
│   ├── Search  
│   ├── Filter  
│   ├── Join  
│   ├── Subscribe  
│   └── Community Feed  
│  
├── Network  
│   ├── Students  
│   ├── Search  
│   ├── Friends  
│   ├── Connections  
│   └── Alumni  
│  
├── Connect  
│   ├── 1-to-1 Chat  
│   ├── Realtime Messages  
│   ├── Typing  
│   ├── Online Status  
│   ├── Read Receipts  
│   ├── Attachments  
│   └── Disappearing Messages  
│  
├── XD  
│   ├── Interests  
│   ├── Personalized Feed  
│   └── Short-form Content  
│  
├── Map  
│   ├── Campus  
│   ├── Places  
│   ├── Students  
│   └── Friends Nearby  
│  
├── Calendar  
│   ├── Events  
│   ├── Exams  
│   └── Important Dates  
│  
├── Arcade  
│   ├── Chess  
│   ├── Tic-Tac-Toe  
│   └── Sudoku  
│  
├── HeadsUp  
│   ├── Notifications  
│   ├── Recommendations  
│   └── Updates  
│  
├── Global Search  
│  
├── Contact Us  
│  
├── Profile  
│  
├── Dark Mode  
│  
└── AI Assistant  
---

# **My recommended hackathon technology stack**

Since you want to **clone all these features**, I'd keep the stack relatively simple:

Frontend  
Next.js \+ TypeScript

UI  
Tailwind CSS / CSS  
shadcn/ui or custom components

Backend  
Next.js API routes / Server Actions

Database  
PostgreSQL

Database/Auth  
Supabase

Realtime Messaging  
Agora Chat

Storage  
Supabase Storage

Maps  
Mapbox / Google Maps

AI  
Groq / OpenAI

Games  
Existing JS libraries

Deployment  
Vercel

### **Most importantly:**

Don't use Agora for **everything**.

Use:

                   ┌───────────────┐  
                    │    Next.js    │  
                    └───────┬───────┘  
                            │  
             ┌──────────────┴──────────────┐  
             │                             │  
             ▼                             ▼  
        ┌───────────┐                 ┌───────────┐  
        │ Supabase  │                 │   Agora   │  
        │           │                 │           │  
        │ Users     │                 │ Messaging │  
        │ Posts     │                 │ Realtime  │  
        │ Friends   │                 │ Typing    │  
        │ Communities│                │ Presence  │  
        │ Calendar  │                 │ Receipts  │  
        │ Events    │                 │           │  
        │ Notifs    │                 │           │  
        └───────────┘                 └───────────┘

## **Why Agora is especially good here**

You'd otherwise have to build:

WebSocket server  
       \+  
Connection management  
       \+  
Message delivery  
       \+  
Typing events  
       \+  
Presence  
       \+  
Read receipts  
       \+  
Offline messages  
       \+  
Push notifications

Agora already provides many of these chat primitives. ([Agora](https://www.agora.io/en/products/chat/?utm_source=chatgpt.com))

And Agora's documentation explicitly describes the Web SDK workflow where clients authenticate with a token, connect to Agora Chat, send messages through the Agora server, and receive messages through SDK events. ([Agora Docs](https://docs-legacy.agora.io/en/agora-chat/agora_chat_get_started_web?platform=Web&utm_source=chatgpt.com))

### **One change I'd make for your specific project**

Because the UI says **"Messages auto-disappear 30 seconds after read"**, make that a **custom feature on top of Agora**:

Agora  
  │  
  ├── Send message  
  ├── Receive message  
  ├── Read receipt  
  └── Realtime delivery  
          │  
          ▼  
Your application  
          │  
          ├── read\_at  
          ├── 30 sec timer  
          └── delete/recall message

That gives you a very convincing demo:

> **"Cohort Connect — secure, real-time, disappearing student messaging."**

Just don't call it true **end-to-end encrypted** unless you implement client-side E2EE; Agora's documented security model covers TLS/SSL in transit and encrypted file storage, which is different from E2EE. ([Agora](https://www.agora.io/en/products/chat/?utm_source=chatgpt.com))

**For a hackathon, my choice would therefore be: `Next.js + Supabase + Agora Chat + Mapbox + Groq/OpenAI`.** This gives you the fastest path to reproducing the screens while still having genuinely real-time messaging rather than a mocked chat.

