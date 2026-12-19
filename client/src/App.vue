<template>
<header>
</header>

<main>
  <RouterView />
</main>


</template>
<style>
html, body {
    margin: 0;
    padding: 0;
    min-height: 100vh;
}

body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
    background: linear-gradient(45deg, #a61b1e, #4d3380, #0082d3);
    animation: gradientAnimation 10s infinite;
    background-size: 600% 600%;
}

@keyframes gradientAnimation {
    0% {
        background-position: 0% 50%;
    }
    50% {
        background-position: 100% 50%;
    }
    100% {
        background-position: 0% 50%;
    }
}

@font-face {
  font-family: 'm6x11pp';
  src: url('./assets/m6x11plusplus.ttf');

}

*{
  font-weight: normal;
}
body {
  font-family: 'm6x11pp', sans-serif;
}
button, input{
  font-family: inherit;
}
.error{
  width: fit-content;
  margin: 15px auto;
  padding: 10px 15px;
  background-color: rgba(79, 99, 103,40%);
  border-radius: 10px;
  display: block;
  text-align: center;
  text-transform: uppercase;

  color: red;

}
</style>