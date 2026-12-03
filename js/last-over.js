const levels = {
    easy: { target: 12, speed: 2800 },
    medium: { target: 18, speed: 2100 },
    hard: { target: 24, speed: 1500 }
};

const state = {
    level: "easy", target: 12, score: 0, balls: 6, wickets: 2,
    active: false, startedAt: 0, duration: 2800, animation: null
};

const $ = (id) => document.getElementById(id);
const ball = $("ball");
const hitButton = $("hit-button");

function updateBoard() {
    $("runs-needed").textContent = Math.max(0, state.target - state.score);
    $("balls-left").textContent = state.balls;
    $("wickets-left").textContent = state.wickets;
    $("score").innerHTML = `${state.score}<em>/${state.target}</em>`;
}

function say(text, tone = "") {
    $("commentary").dataset.tone = tone;
    $("commentary").querySelector("span").textContent = text;
}

function launchBall() {
    if (state.balls <= 0 || state.wickets <= 0 || state.score >= state.target) return;
    state.active = true;
    state.startedAt = performance.now();
    $("timing-status").textContent = "TIME YOUR SHOT";
    hitButton.classList.add("ready");

    const move = (now) => {
        if (!state.active) return;
        const progress = Math.min(1, (now - state.startedAt) / state.duration);
        ball.style.transform = `translateX(${progress * 100}%)`;
        $("timing-cursor").style.left = `${progress * 100}%`;
        if (progress >= 1) resolveShot(null);
        else state.animation = requestAnimationFrame(move);
    };
    state.animation = requestAnimationFrame(move);
}

function resolveShot(forcedProgress) {
    if (!state.active) return;
    state.active = false;
    cancelAnimationFrame(state.animation);
    hitButton.classList.remove("ready");
    const progress = forcedProgress === null ? 1 : forcedProgress;
    state.balls -= 1;

    let runs = 0;
    let text;
    let tone = "miss";
    if (progress >= .43 && progress <= .57) {
        runs = 6; tone = "six"; text = "That's gone into the stands! SIX!";
    } else if (progress >= .30 && progress <= .70) {
        runs = 4; tone = "four"; text = "Timed beautifully - that's FOUR!";
    } else if (progress >= .17 && progress <= .83) {
        runs = 1; tone = "single"; text = "Quick single taken. Keep the scoreboard moving.";
    } else if (Math.random() < .35) {
        state.wickets -= 1; tone = "wicket"; text = "Clean bowled! The pressure got to you.";
    } else {
        text = "Dot ball. The bowler wins that one.";
    }

    state.score += runs;
    updateBoard();
    $("timing-status").textContent = runs ? `${runs} RUN${runs === 1 ? "" : "S"}!` : tone === "wicket" ? "WICKET!" : "DOT BALL";
    say(text, tone);

    if (state.score >= state.target || state.balls === 0 || state.wickets === 0) {
        setTimeout(endGame, 650);
    } else {
        ball.style.transform = "translateX(0)";
        $("timing-cursor").style.left = "0";
        setTimeout(launchBall, 800);
    }
}

function endGame() {
    const won = state.score >= state.target;
    const finish = `${state.score}/${state.target}`;
    const previous = localStorage.getItem("lastOverBest");
    if (won && (!previous || Number(finish.split("/")[0]) > Number(previous.split("/")[0]))) {
        localStorage.setItem("lastOverBest", finish);
        showBest();
    }
    $("result-kicker").textContent = won ? "CHASE COMPLETE" : "INNINGS COMPLETE";
    $("result-title").textContent = won ? "CHAMPION!" : "SO CLOSE";
    $("result-copy").textContent = won ? "You owned the final over. The crowd will remember this one." : "The target slipped away, but every great finish starts with another chance.";
    $("result-score").textContent = finish;
    $("result-overlay").hidden = false;
    hitButton.disabled = true;
}

function showBest() {
    $("best-finish").textContent = `BEST: ${localStorage.getItem("lastOverBest") || "-"}`;
}

function resetGame() {
    cancelAnimationFrame(state.animation);
    state.target = levels[state.level].target;
    state.duration = levels[state.level].speed;
    state.score = 0; state.balls = 6; state.wickets = 2; state.active = false;
    $("result-overlay").hidden = true;
    hitButton.disabled = false;
    ball.style.transform = "translateX(0)";
    $("timing-cursor").style.left = "0";
    $("timing-status").textContent = "WAITING FOR THE BALL";
    say("Here we go - watch the ball closely.");
    updateBoard();
    setTimeout(launchBall, 500);
}

hitButton.addEventListener("click", () => {
    if (state.active) resolveShot(Math.min(1, (performance.now() - state.startedAt) / state.duration));
});

document.addEventListener("keydown", (event) => {
    if (event.code === "Space") {
        event.preventDefault();
        hitButton.click();
    }
});

document.querySelectorAll(".difficulty").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelector(".difficulty.active").classList.remove("active");
        button.classList.add("active");
        state.level = button.dataset.level;
        resetGame();
    });
});

$("play-again").addEventListener("click", resetGame);
showBest();
resetGame();
