"use strict";
(() => {
  const el = id => document.getElementById(id);
  const stages = ["gold","switch","diagnosis"].map(el);
  const clips = [...document.querySelectorAll("video")];
  const choices = stages.map(n => [...n.querySelectorAll(".choices button")]);
  const keys = [2,1,1];
  let current = 0;
  let votes = [null,null,null];
  const finished = (() => {
    const tell = text => { el("status").textContent = text; };
    const unavailable = "Practice mode. Course completion isn’t connected. Your answers stay on this screen.";
    function find(start) {
      try {
        let w = start;
        for (let i=0; w && i<12; i++) {
          if (w.API && typeof w.API.LMSInitialize === "function") return w.API;
          if (w.parent === w) break;
          w = w.parent;
        }
      } catch { /* A cross-origin parent is not a usable SCORM adapter. */ }
      return null;
    }
    let api = find(window);
    if (!api) {
      try { api = find(window.opener || window.top.opener); } catch { /* Standalone launch */ }
    }
    const ok = value => String(value).toLowerCase() === "true";
    let active = false, saved = false;
    function close() {
      if (!active) return;
      active = false;
      try { api.LMSFinish(""); } catch { /* Completion has its own commit. */ }
    }
    try {
      if (!api || !ok(api.LMSInitialize(""))) throw Error("Unable to start");
      active = true;
      window.addEventListener("pagehide",close);
      function read(field) {
        const value = api.LMSGetValue(field);
        if (typeof api.LMSGetLastError === "function" && String(api.LMSGetLastError()) !== "0") throw Error("Course status unavailable");
        return value;
      }
      const state = read("cmi.core.lesson_status");
      const mode = read("cmi.core.lesson_mode");
      if (mode !== "normal" || !["not attempted","incomplete"].includes(state)) {
        tell("Review mode. No course results will change.");
        return () => {};
      }
      tell("Your course receives completion after the reveal. Your choices and score stay here.");
    } catch {
      tell(unavailable);
      return () => {};
    }
    return () => {
      if (saved) return;
      try {
        if (!active || !ok(api.LMSSetValue("cmi.core.lesson_status","completed")) || !ok(api.LMSCommit(""))) throw Error("Commit failed");
        saved = true;
        tell("Your course accepted the completion update. Your score stays here.");
      } catch {
        tell("Course completion could not be confirmed. Check with your instructor.");
      }
    };
  })();
  function mediaError() {
    el("mediaNote").textContent = "Video unavailable? Open “Solve it without video” to play with the same clues.";
  }
  clips.forEach(v => {
    v.addEventListener("error",mediaError);
    v.querySelector("source").addEventListener("error",mediaError);
  });
  for (const b of document.querySelectorAll("[data-replay]")) {
    b.onclick = async () => {
      const clip = el(b.dataset.replay);
      try {
        clip.currentTime = 0;
        await clip.play();
      } catch { mediaError(); }
    };
  }
  for (const b of document.querySelectorAll("[data-slow]")) {
    b.onclick = () => {
      const clip = el(b.dataset.slow);
      const on = clip.playbackRate !== 0.5;
      try {
        clip.playbackRate = on ? 0.5 : 1;
        b.setAttribute("aria-pressed",String(on));
      } catch { el("mediaNote").textContent = "Try playback speed in the video player."; }
    };
  }
  function mark() {
    choices[current].forEach((b,i) => b.setAttribute("aria-pressed",String(votes[current] === i)));
    el("advance").disabled = votes[current] === null;
  }
  choices.forEach((row,r) => row.forEach((button,v) => {
    button.onclick = () => {
      if (r !== current) return;
      votes[r] = v;
      mark();
    };
  }));
  const labels = ["CLIP 1 / 2","CLIP 2 / 2","REPAIR","RESULT"];
  function render(next,focus=true) {
    current = next;
    clips.forEach(v => v.pause());
    el("mediaNote").textContent = "";
    stages.forEach((n,i) => n.hidden = current !== i);
    el("lead").hidden = current !== 0;
    el("progress").textContent = labels[current];
    el("done").hidden = current !== 3;
    el("back").hidden = current === 0;
    el("advance").parentElement.hidden = current === 3;
    if (current < 3) {
      el("advance").textContent = ["Next clip →","Make a repair →","Check my calls"][current];
      if (current === 2) el("yourCounts").textContent = "Your counts · Gold "+choices[0][votes[0]].textContent+" · Presses "+choices[1][votes[1]].textContent;
      mark();
    } else {
      const score = votes.filter((v,i) => keys[i] === v).length;
      el("score").textContent = score+" / 3 · "+["Check both replays","One solid call","Almost there","You caught both tricks"][score];
      el("report").textContent = el("yourCounts").textContent+" · Repair · "+choices[2][votes[2]].textContent;
      finished();
    }
    if (focus) {
      (current === 3 ? el("score") : el("q"+current)).focus({preventScroll:true});
      (current === 3 ? el("done") : stages[current]).scrollIntoView({block:"start"});
    }
  }
  el("back").onclick = () => { if (current > 0 && current < 3) render(current-1); };
  el("advance").onclick = () => { if (current < 3 && votes[current] !== null) render(current+1); };
  el("restart").onclick = () => {
    votes = [null,null,null];
    for (const v of clips) {
      v.playbackRate=1;
      if (v.readyState) v.currentTime=0;
    }
    document.querySelectorAll("[data-slow],.choices button").forEach(b => b.setAttribute("aria-pressed","false"));
    stages.forEach(n => n.querySelectorAll("details").forEach(d => d.open=false));
    render(0);
  };
  // Attach inline English cues so captions also work from an extracted ZIP without fetching a sidecar file.
  for (const [video,lines] of [[el("ring"),[[0.0, 1.4, "Pause on gold. Round 1.\n[Notes climb around the ring]"], [1.4, 3.0, "[Chime and sparks on the star]\nCatch the moving light."], [3.0, 4.2, "Round 2. Same target. Faster.\n[Notes speed up]"], [4.2, 5.4, "[Chime and sparks on the star]"], [5.4, 6.3, "Last round. Blink?\n[Notes double in speed from round 1]"], [6.3, 7.5, "[Chime and sparks on the star]\nDid you get all three?"], [7.5, 7.8, "[Chime again]"], [7.8, 9.5, "[Victory tune] Beat it. Build it.\nPlay Cyclone in Arcade. Circuit Quest."]]],[el("pin"),[[0.0, 2.5, "[Quick beeps] Who pressed that?\nThe button stays up. The count climbs."], [2.5, 5.43, "[Warble] Floatling appears.\nThe input floats. Noise looks like a press."], [5.43, 7.02, "[Thump] Pull-down added.\nIdle now stays LOW."], [7.02, 7.95, "[Chime] Pressed HIGH. Released LOW."], [7.95, 9.4, "One press. One pulse.\nHunt the bug in Circuit Quest."]]]]) {
    try {
      const track = video.addTextTrack("captions","English","en");
      for (const [start,end,line] of lines) track.addCue(new VTTCue(start,end,line));
      track.mode = "hidden";
    } catch { /* The text clues remain available on devices without cue support. */ }
  }
  render(0,false);
})();
