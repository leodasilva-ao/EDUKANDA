'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, Award, Target, Heart, Lightbulb, MapPin, BookOpen, Brain, Zap, Globe, TrendingUp, Star, Quote, ArrowRight, Play, GraduationCap } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { AnimatedSection } from '@/components/AnimatedSection'
import { FloatingElements } from '@/components/FloatingElements'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import NossaHistoriaPage from '@/components/pages/NossaHistoriaPage'

export default function Page() {
  return <NossaHistoriaPage />
}
