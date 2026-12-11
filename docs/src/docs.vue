<template>
    <div class="sticky-top bg-body-tertiary border-bottom border-body d-lg-none">
        <div class="container-xxl">
            <div class="d-flex justify-content-between align-items-center py-2">
                <a href="#" role="button" class="link-body-emphasis text-decoration-none"
                    @click.prevent="offcanvasSidebarRef.toggle()"><bi-list /> 菜单</a>
                <div class="dropdown" id="dropdown-toc">
                    <a href="#" role="button" class="link-body-emphasis text-decoration-none dropdown-toggle"
                        data-bs-toggle="dropdown" aria-expanded="false">本页目录</a>
                    <nav class="dropdown-menu" style="max-height: 75vh; overflow-y: auto" id="dropdown-menu-toc"></nav>
                </div>
            </div>
        </div>
    </div>

    <div class="container-xxl">
        <div class="docs-layout">
            <bv-offcanvas ref="offcanvasSidebarRef" title="文档菜单"
                offcanvas-class="offcanvas-lg offcanvas-start docs-sidebar"
                offcanvas-style="--bs-offcanvas-width: 75vw;">
                <ul ref="sidebarRef" class="list-unstyled">
                    <li v-for="t in data.docSidebar" class="mb-4">
                        <h6 class="fw-bold ms-1">{{ t['zh-CN'] }}</h6>
                        <ul class="list-unstyled">
                            <li v-for="tt in t.pages">
                                <RouterLink :to="`/docs/${t.slug}/${tt.slug}`"
                                    class="docs-sidebar-link small d-flex align-items-center"
                                    exact-active-class="active"><span>{{ tt['zh-CN'] }}</span><span
                                        class="small ms-1">{{ tt.title
                                        }}</span><span class="text-success ms-auto" v-if="tt.vue">vue</span>
                                </RouterLink>
                            </li>
                        </ul>
                    </li>
                </ul>
            </bv-offcanvas>
            <main class="docs-main">
                <router-view />
            </main>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import data from '@/assets/data.js';

const offcanvasSidebarRef = ref(null);
const sidebarRef = ref(null);
onMounted(() => {
    sidebarRef.value.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.innerWidth < 992) {
            offcanvasSidebarRef.value.toggle();
        }
    });

    const dropdown = document.getElementById('dropdown-toc');
    dropdown.addEventListener('show.bs.dropdown', (event) => {
        if (document.querySelector('nav.docs-toc>ul')) {
            document.getElementById('dropdown-menu-toc').appendChild(document.querySelector('nav.docs-toc>ul'));
        } else {
            document.getElementById('dropdown-menu-toc').innerHTML = `<p class="p-3">Not Toc</p>`
        }
    });
    dropdown.addEventListener('hide.bs.dropdown', (event) => {
        if (document.querySelector('nav.docs-toc')) {
            document.querySelector('nav.docs-toc').appendChild(document.querySelector('#dropdown-menu-toc>ul'));
        }
    });
});
</script>
