import { createRouter, createWebHistory } from 'vue-router'

import GameView from '../views/GameView.vue'
import LobbyView from '../views/LobbyView.vue'
import MainMenuView from '../views/MainMenuView.vue'


const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            redirect: '/menu'
        },
        {
            path: '/menu',
            name: 'menu',
            component: MainMenuView
        },
        {
            path: '/lobby/:code',
            name: 'lobby',
            component: LobbyView
        },
        {
            path: '/game/:code',
            name: 'game',
            component: GameView
        }

    ]
})

export default router