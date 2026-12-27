<script setup>
import HeroSection from '@/components/home/HeroSection.vue'
import ProjectsPopover from '@/components/home/ProjectsPopover.vue'
import AboutSection from '@/components/home/AboutSection.vue'
import portrait from '@/assets/images/amirhossein.webp'
import { profile } from '@/data/profile.js'
import { getSiteUrl } from '#shared/utils/site-url.js'

const config = useRuntimeConfig()
const url = getSiteUrl(config)
const imagePath = new URL(portrait, url).pathname
const image = new URL(imagePath, url).href
const title = `${profile.name} | توسعه‌دهنده بک‌اند`

useSeoMeta({
  title,
  description: profile.description,
  author: profile.name,
  ogType: 'profile',
  ogLocale: 'fa_IR',
  ogSiteName: profile.name,
  ogTitle: title,
  ogDescription: profile.description,
  ogUrl: url,
  ogImage: image,
  ogImageAlt: profile.name,
  ogImageWidth: 1254,
  ogImageHeight: 1254,
  twitterCard: 'summary',
  twitterTitle: title,
  twitterDescription: profile.description,
  twitterImage: image,
  twitterImageAlt: profile.name,
})

useHead({
  link: [{ rel: 'canonical', href: url }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${url}#profile`,
      url,
      name: title,
      inLanguage: 'fa-IR',
      mainEntity: {
        '@type': 'Person',
        '@id': `${url}#person`,
        name: profile.name,
        alternateName: profile.username,
        jobTitle: 'توسعه‌دهنده بک‌اند',
        description: profile.biography,
        url,
        image,
        knowsAbout: profile.skills,
        sameAs: [profile.links.github, profile.links.telegram],
      },
    }).replace(/</g, '\\u003c'),
  }],
})
</script>

<template>
  <div>
    <main id="main-content" tabindex="-1">
      <HeroSection />
      <AboutSection />
    </main>
    <ProjectsPopover />
  </div>
</template>
