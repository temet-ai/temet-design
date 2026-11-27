---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Playing audio
source: https://developer.apple.com/design/human-interface-guidelines/playing-audio
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-audio.json
section: Patterns
read: in full
applies_to_desktop: partly
guide_pages: [accessibility, interaction, progress, button, messages]
---

# Playing audio

> People expect rich audio experiences that automatically adjust when the context changes on the device.

## Page structure

An introduction with three short definitions (Silence, Volume, Headphones), then Best practices with a table of five audio categories, Handling interruptions, and Platform considerations for iOS and iPadOS, macOS, tvOS, visionOS and watchOS. One decorative sketch at the top; no do and don't figures. Rules are bold-lead paragraphs.

## Rules and best practices

### Introduction

- Devices play audio through internal or external speakers, headphones, and wirelessly through Bluetooth or AirPlay. People change sound with volume buttons, the Ring/Silent switch on iPhone, headphone controls, the Control Center volume slider, and sound controls in third-party accessories. Whether sound is primary or an embellishment, make sure it behaves as people expect as they change volume and output.
- **Silence.** People switch a device to silent to avoid interruption by unexpected sounds like ringtones and incoming message tones. They also want nonessential sounds silenced: keyboard clicks, sound effects, game soundtracks, other audible feedback. In silent mode a device plays only audio people explicitly initiate, like media playback, alarms, and audio/video messaging.
- **Volume.** People expect their volume settings to affect all sound in the system, including music and in-app sound effects, regardless of how they adjust the volume. The exception is the ringer volume on iPhone, which people adjust separately in Settings.
- **Headphones.** People use headphones to keep listening private and sometimes to free their hands. When headphones connect, sound reroutes automatically without interruption; when they disconnect, playback pauses immediately.

### Best practices

- **Adjust levels automatically when necessary — don't adjust the overall volume.** An app can adjust relative, independent volume levels to get a good mix, but the system volume always governs the final output.
- **Permit rerouting of audio when possible.** People often want a different output device, for example a living room stereo, car radio, or Apple TV. Support this unless there's a compelling reason not to.
- **Use the system-provided volume view to let people make audio adjustments.** The volume view includes a volume-level slider and a control for rerouting audio output. You can customize the slider's appearance (MPVolumeView).
- **Choose an audio category that fits the way your app or game uses sound.** The category decides whether sounds mix with other audio, play in the background, or stop when the Ring/Silent switch is set to silent. Pick a category that meets people's expectations; for example, don't make people stop listening to music from another app if you don't need to (AVAudioSession.Category).
- **Respond to audio controls only when it makes sense.** People control playback from outside your app, in Control Center or with headphone controls, whether the app is in the foreground or background. Respond if your app is actively playing audio, in a clear audio-related context, or connected to a Bluetooth or AirPlay device. Otherwise, when people activate a control, avoid halting audio playing from another app.
- **Avoid repurposing audio controls.** People expect audio controls to behave consistently in all apps; don't redefine their meaning. If your app doesn't support certain controls, don't respond to them.
- **Consider creating custom audio player controls only if you need to offer commands that the system doesn't support.** For example, custom increments for skipping forward or backward, or content related to the playing audio such as a sports score.
- **Let other apps know when your app finishes playing temporary audio.** If your app can temporarily interrupt other apps' audio, flag your audio session so they know when they can resume (notifyOthersOnDeactivation).

Audio categories:

| Category | Meaning | Behavior |
|---|---|---|
| Solo ambient | Sound isn't essential, but it silences other audio. For example, a game with a soundtrack. | Responds to the silence switch. Doesn't mix with other sounds. Doesn't play in the background. |
| Ambient | Sound isn't essential, and it doesn't silence other audio. For example, a game that lets people play music from another app during gameplay in place of the game's soundtrack. | Responds to the silence switch. Mixes with other sounds. Doesn't play in the background. |
| Playback | Sound is essential and might mix with other audio. For example, an audiobook or educational app that teaches a foreign language, which people might want to listen to after leaving the app. | Doesn't respond to the silence switch. May or may not mix with other sounds. Can play in the background. |
| Record | Sound is recorded. For example, a note-taking app that offers an audio recording mode. An app of this nature might switch its category to playback if it lets people play the recorded notes. | Doesn't respond to the silence switch. Doesn't mix with other sounds. Can record in the background. |
| Play and record | Sound is recorded and played, potentially simultaneously. For example, an audio messaging or video calling app. | Doesn't respond to the silence switch. May or may not mix with other sounds. Can record and play in the background. |

### Handling interruptions

- Most apps and games rely on the system's default interruption behavior, but you can customize it.
- **Determine how to respond to audio-session interruptions.** For example, an app that records, or does other audio tasks people don't want interrupted, can tell the system not to interrupt the playing audio for an incoming call unless people accept it. Another example is a VoIP app, which must end a call when people close the Smart Folio of their iPad while using the built-in microphone. Closing the Smart Folio automatically mutes the iPad microphone and by default interrupts the associated audio session. If a VoIP app restarts the session when the Smart Folio reopens, it risks invading privacy by unmuting the microphone without people knowing. Inspect an interruption to decide the right response (Handling audio interruptions).
- **When an interruption ends, determine whether to resume audio playback automatically.** An interruption can be resumable, like an incoming phone call, or nonresumable, like people starting a new music playlist. Use the interruption type and your app's type to decide. A media playback app that was actively playing should check that the type is resumable before continuing. A game doesn't need to check, because it plays audio without an explicit user choice (shouldResume).

## Platform considerations

### macOS

- In macOS, notification sounds mix with other audio by default.

### Other platforms

- tvOS: the system plays audio only when people initiate it, through interactions in apps and games or device calibrations. tvOS doesn't play sounds to accompany components like alerts or notifications.

#### iOS, iPadOS

- **Use the system's sound services to play short sounds and vibrations.** For developer guidance, see Audio Services.

#### visionOS

- Subtle, expressive sounds are everywhere in visionOS, enhancing experiences and providing essential feedback when people look at a virtual object and use gestures to interact with it. The system combines audio algorithms with information about a person's physical surroundings to produce *Spatial Audio*, which is sound that people can perceive as coming from specific locations in space, not just from speakers.
- Important: In visionOS, as in every platform, avoid communicating important information using only sound. Always provide additional ways to help people understand your app. For guidance, see Accessibility.
- In visionOS, audio playback from the Now Playing app pauses automatically when people close the app's window, and audio from an app that isn't the Now Playing app can duck when people look away from it to different app.
- **Prefer playing sound.** People generally choose to keep sounds audible while they're wearing the device, so an app that doesn't play sound — especially in an immersive moment — can feel lifeless and may even seem broken. Throughout the design process, look for opportunities to create meaningful sounds that aid navigation and help people understand the spatial qualities of your app.
- **Design custom sounds for custom UI elements.** In general, a system-provided element plays sound to help people locate it and receive feedback when they interact with it. To help people interact with your custom elements, design sounds that provide feedback and enhance the spatial experience of your app.
- **Use Spatial Audio to create an intuitive, engaging experience.** Because people can perceive Spatial Audio as coming from anywhere around them, it works especially well in a fully immersive context as a way to help an experience feel lifelike. *Ambient audio* provides pervasive sounds that can help anchor people in a virtual world and an *audio source* can sound like it comes from a specific object. As you build the soundscape for your app, consider using both types of audio.
- **Consider defining a range of places from which your app sounds can originate.** Spatial Audio helps people locate the object that's making sound, whether it's stationary or moving in space. For example, when people move an app window that's playing audio, the sound continues to come directly from the window, wherever people move it.
- **Consider varying sounds that people could perceive as repetitive over time.** For example, the system subtly varies the pitch and volume of the virtual keyboard's sounds, suggesting the different sounds a physical keyboard can make as people naturally vary the speed and forcefulness of their typing. An efficient way to achieve a pleasing variation in sound is to randomize a sound file's pitch and volume during playback, instead of creating different files.
- **Decide whether you need to play sound that's fixed to the wearer or tracked by the wearer.** People perceive *fixed* sound as if it's pointed at them, regardless of the direction they look or the virtual objects they move. In contrast, people tend to perceive *tracked* sound as coming from a particular object, so moving the object closer or farther away changes what they hear. In general, you want to use tracked sound to enhance the realism of your experience, but there could be cases where fixed sound is a good choice. For example, Mindfulness uses fixed sound to envelop the wearer in an engaging, peaceful setting.

#### watchOS

- In watchOS, the system manages audio playback. An app can play short audio clips while it's active and running in the foreground, or it can play longer audio that continues even when people lower their wrist or switch to another app. For developer guidance, see Playing Background Audio.
- **Use the recommended encoding values for media assets.** Specifically, use the 64 kbps HE-AAC (High-Efficiency Advanced Audio Coding) format to produce good-quality audio with lower data requirements.
- **Consider presenting a Now Playing view so people can control current or recently played audio without leaving your app.** The system-provided Now Playing view also displays information about the current audio source — which might be another app on a person's Apple Watch or iPhone — and automatically selects the current or most recently used source. For developer guidance, see Adding a Now Playing View.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| playing-audio-01 | Silent mode: when people have muted the device or tab, play only audio they explicitly start (media playback, alarms, audio/video messages) and silence nonessential sounds such as UI clicks, effects and soundtracks. | adapt | Honour the OS mute and the browser tab mute; never autoplay sound; UI sounds are off unless the person turned them on. | accessibility |
| playing-audio-02 | System volume governs all sound in the app, including music and in-app effects; the Ring/Silent ringer exception is iPhone only. | adapt | Never override or bypass the OS volume; in-page players only set their own relative level (media element volume), and the system volume has the last word. | accessibility |
| playing-audio-03 | Headphones: on connect sound reroutes without interruption; on disconnect playback pauses immediately. | adapt | A page or app that plays audio pauses on output-device loss where the platform reports it (media session / device change); reroute is left to the OS. | interaction |
| playing-audio-04 | Adjust relative levels automatically if needed, but never adjust the overall volume; the system volume governs the final output. | adopt | Relative mix only, via the element volume property; no code that sets OS volume. | accessibility |
| playing-audio-05 | Permit rerouting of audio to another output device unless there is a compelling reason not to. | adapt | Do not lock audio to a device; expose the browser or OS output chooser (setSinkId where offered) in media-heavy apps. | interaction |
| playing-audio-06 | Use the system-provided volume view (slider plus reroute control) for audio adjustments; customizing slider appearance is allowed. | adapt | Use the native volume control of the media element, or a `c-*` slider that is a styled range input with ARIA name and value, plus the OS output chooser. | progress |
| playing-audio-07 | Choose an audio category that fits the use of sound: mix with other audio, play in background, or stop on silent. Don't stop other apps' music if not needed. | adapt | A desktop page does not stop other tabs or apps; background playback is opt-in; only media the person started may hold audio focus. | interaction |
| playing-audio-08 | Audio category table (Solo ambient, Ambient, Playback, Record, Play and record) with their silence-switch, mixing and background behaviours. | leave | outside the desktop-only scope: AVAudioSession categories and the iPhone silence switch. | - |
| playing-audio-09 | Respond to audio controls (Control Center, headphone buttons) only when the app is playing, in a clear audio context, or connected over Bluetooth or AirPlay; otherwise don't halt another app's audio. | adapt | Register media-key and Media Session handlers only while this page is the one playing; never capture media keys otherwise. | interaction |
| playing-audio-10 | Avoid repurposing audio controls: they behave the same in every app; don't respond to controls you don't support. | adopt | Play, pause, next, previous and volume keep their usual meaning in any media control. | interaction |
| playing-audio-11 | Create custom audio player controls only to offer commands the system doesn't support (custom skip increments, related content such as a score). | adapt | A custom player is allowed for extra commands, built from the guide's button and progress components and keeping native keyboard behaviour. | button |
| playing-audio-12 | Tell other apps when temporary audio has finished so they can resume (notifyOthersOnDeactivation). | adapt | Release audio focus on stop (end the media session, pause cleanly) so other media can resume. | interaction |
| playing-audio-13 | Decide how to respond to audio-session interruptions (do not interrupt a recording for a call unless accepted; never unmute a microphone without the person knowing after an interruption such as closing the Smart Folio). | adapt | Never re-enable a microphone or camera automatically after an interruption; require a visible person action. | accessibility |
| playing-audio-14 | On interruption end, decide whether to resume: resumable interruptions (a phone call) resume media playback; nonresumable ones (a new playlist) do not; a game with no explicit user choice may resume without checking. | adapt | Resume only when the interruption was resumable (for example a transient pause) and the person had started playback; otherwise stay paused. | interaction |
| playing-audio-15 | macOS: notification sounds mix with other audio by default. | adopt | A notification or toast sound never ducks or stops the person's media and is off by default. | messages |
| playing-audio-16 | Never communicate important information by sound alone; provide another way to understand it (stated for visionOS, true on every platform). | adopt | Every sound cue has a visual and text equivalent, in line with status always icon plus word plus colour. | accessibility |
| playing-audio-17 | iOS, iPadOS: use the system's sound services for short sounds and vibrations. (also iOS, iPadOS: Use the system's sound services to play short sounds and vibrations) | leave | outside the desktop-only scope: Audio Services on iOS. | - |
| playing-audio-18 | tvOS: the system plays audio only when people initiate it; no sounds accompany alerts or notifications. | leave | outside the desktop-only scope: tvOS system behaviour (the desktop rule is covered by playing-audio-01). | - |
| playing-audio-19 | visionOS: prefer playing sound; design custom sounds for custom UI elements; use Spatial Audio (ambient audio, audio sources); define a range of places sounds originate from; vary repetitive sounds (randomize pitch and volume of one file); choose fixed or tracked sound. | leave | outside the desktop-only scope: Spatial Audio in visionOS. | - |
| playing-audio-20 | visionOS: Now Playing audio pauses when the app window closes; other audio can duck when people look away. | leave | outside the desktop-only scope: visionOS windowing and gaze. | - |
| playing-audio-21 | watchOS: encode media assets as 64 kbps HE-AAC. (also watchOS: Use the recommended encoding values for media assets) | leave | outside the desktop-only scope: watchOS asset budget. | - |
| playing-audio-22 | watchOS: consider a Now Playing view to control current or recently played audio without leaving the app, showing the current source. | leave | outside the desktop-only scope: watchOS Now Playing view. | - |
| playing-audio-23 | visionOS: Prefer playing sound; an app without sound, especially in an immersive moment, can feel lifeless or even broken. | leave | outside the desktop-only scope: headset; on a desktop UI sound is off by default (playing-audio-15) | - |
| playing-audio-24 | visionOS: Design custom sounds for custom UI elements, so people get feedback and spatial cues when they interact with them. | leave | outside the desktop-only scope: headset spatial feedback; desktop controls give visual feedback and need no sound | - |
| playing-audio-25 | visionOS: Use Spatial Audio to create an intuitive, engaging experience: ambient audio for pervasive sounds and audio sources for sound from a specific object. | leave | outside the desktop-only scope: Spatial Audio in a headset | - |
| playing-audio-26 | visionOS: Consider defining a range of places from which your app sounds can originate; sound from a moved window keeps coming from the window. | leave | outside the desktop-only scope: positional audio in a headset | - |
| playing-audio-27 | visionOS: Consider varying sounds that people could perceive as repetitive over time, for example by randomizing a sound file's pitch and volume during playback instead of creating different files. | adapt | If the product plays a repeated cue (typing, steps), randomize pitch and volume slightly in Web Audio instead of shipping variants. | interaction |
| playing-audio-28 | visionOS: Decide whether sound is fixed to the wearer (pointed at them whatever they look at) or tracked (comes from an object and changes with distance). | leave | outside the desktop-only scope: head-tracked sound; desktop audio is fixed stereo | - |
