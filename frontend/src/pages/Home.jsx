import React from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  CodeIcon,
  SparklesIcon,
  UsersIcon,
  VideoIcon,
  ZapIcon,
} from "lucide-react";
import { Link } from "react-router";
import { SignInButton, SignUpButton } from "@clerk/react";

function Home() {
  return (
    <div className="bg-linear-to from-base-100 via-base-200 to-base-300">
      {/* navbar */}
      <nav className="bg-base-100/80 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto p-4 flex items-center justify-between">
          {/* logo */}
          <Link
            to={"/"}
            className="flex items-center gap-3 hover:scale-105 transition-transform duration-200"
          >
            <div className="size-10 rounded-lg bg-linear-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-md">
              <SparklesIcon className="size-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl bg-linear-to-t from-primary via-secondary to-accent bg-clip-text text-transparent font-mono tracking-wider">
                LeetArena
              </span>
              <span className="text-xs text-base-content/50 font-semibold -mt-1">
                Code Together
              </span>
            </div>
          </Link>
          {/* Auth */}
          <SignUpButton mode="modal">
            <button className="group py-3 px-6 bg-linear-to-r from-primary to-secondary rounded-xl text-white font-semibold text-sm shadow-lg  hover:shadow-xl transition-all duration-200 hover:scale-105 flex items-center gap-2">
              <span>Get Started</span>
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </SignUpButton>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="space-y-6">
            <div className="badge badge-primary badge-lg">
              <ZapIcon className="size-4" />
              <span>Real-time Collaboration</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              <span className="bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Code Together,
              </span>
              <br />
              <span className="text-base-content">Learn Together</span>
            </h1>
            {/* Description */}
            <p className="text-xl text-base-content/70 leading-relaxed max-w-xl">
              The ultimate platform for collaborative coding sessions and pair
              programming. Connect face-to-face, code in real-time , and ace
              your technical interview.
            </p>
            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              <div className="badge badge-lg badge-outline">
                <CheckIcon className="size-4 text-success" />
                <span>Live Video Chat</span>
              </div>
              <div className="badge badge-lg badge-outline">
                <CheckIcon className="size-4 text-success" />
                <span>Code Editor</span>
              </div>
              <div className="badge badge-lg badge-outline">
                <CheckIcon className="size-4 text-success" />
                <span>Multi Language</span>
              </div>
            </div>
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <SignUpButton mode="modal">
                <button className="btn btn-primary btn-lg">
                  Start Coding Now
                  <ArrowRightIcon className="size-4" />
                </button>
              </SignUpButton>
              <button className="btn btn-outline btn-lg">
                <VideoIcon className="size-5" />
                Watch Demo
              </button>
            </div>
            {/* Stats */}
            <div className="stats stats-vertical lg:stats-horizontal bg-base-100 shadow-lg">
              <div className="stat">
                <div className="stat-value text-primary">2K+</div>
                <div className="stat-title font-semibold">Active Users</div>
              </div>
              <div className="stat">
                <div className="stat-value text-secondary">20K+</div>
                <div className="stat-title font-semibold">Sessions</div>
              </div>
              <div className="stat">
                <div className="stat-value text-accent">99.99%</div>
                <div className="stat-title font-semibold">Uptime</div>
              </div>
            </div>
          </div>
          {/* Right */}
          <img
            src="/hero.png"
            alt="Hero-Section-Right"
            className="w-full h-auto rounded-3xl shadow-2xl border-4 border-base-100 hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Everything You Need To{" "}
            <span className=" text-primary font-mono">Succeed</span>
          </h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Powerful features designed to make your coding interviews seamless
            and productive
          </p>
        </div>
        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* 1 */}
          <div className="group relative overflow-hidden rounded-3xl bg-linear-to-br from-base-200 to-base-300 border border-base-content/10 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-2xl">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {/* Decorative Blur */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500" />

            <div className="relative card-body items-center text-center p-8">
              {/* Icon Container */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full scale-125 opacity-60 group-hover:opacity-100 transition duration-300" />

                <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br from-primary to-secondary shadow-lg shadow-primary/30 group-hover:rotate-6 transition-transform duration-300">
                  <VideoIcon className="size-10 text-white" />
                </div>
              </div>

              {/* Title */}
              <h2 className="card-title text-2xl font-bold tracking-tight">
                HD Video Call
              </h2>

              {/* Description */}
              <p className="text-base-content/70 leading-relaxed max-w-xs">
                Crystal clear video calls with smooth, lag-free communication
                for professional interview experiences.
              </p>

              {/* Bottom Badge */}
              <div className="mt-5 badge badge-primary badge-outline px-4 py-3 font-medium">
                Real-Time Communication
              </div>
            </div>
          </div>
          {/* 2 */}
          <div className="group relative overflow-hidden rounded-3xl bg-linear-to-br from-base-200 to-base-300 border border-base-content/10 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-2xl">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {/* Decorative Blur */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500" />

            <div className="relative card-body items-center text-center p-8">
              {/* Icon Container */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full scale-125 opacity-60 group-hover:opacity-100 transition duration-300" />

                <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br from-primary to-secondary shadow-lg shadow-primary/30 group-hover:rotate-6 transition-transform duration-300">
                  <CodeIcon className="size-10 text-white" />
                </div>
              </div>

              {/* Title */}
              <h2 className="card-title text-2xl font-bold tracking-tight">
                Live Code Editor
              </h2>

              {/* Description */}
              <p className="text-base-content/70 leading-relaxed max-w-xs">
                Collaborate in real-time with syntax highlighting and multiple
                language support
              </p>

              {/* Bottom Badge */}
              <div className="mt-5 badge badge-primary badge-outline px-4 py-3 font-medium">
                Multi-Languages Support
              </div>
            </div>
          </div>
          {/* 3 */}
          <div className="group relative overflow-hidden rounded-3xl bg-linear-to-br from-base-200 to-base-300 border border-base-content/10 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-2xl">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {/* Decorative Blur */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500" />

            <div className="relative card-body items-center text-center p-8">
              {/* Icon Container */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full scale-125 opacity-60 group-hover:opacity-100 transition duration-300" />

                <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br from-primary to-secondary shadow-lg shadow-primary/30 group-hover:rotate-6 transition-transform duration-300">
                  <UsersIcon className="size-10 text-white" />
                </div>
              </div>

              {/* Title */}
              <h2 className="card-title text-2xl font-bold tracking-tight">
                Easy Collaboration
              </h2>

              {/* Description */}
              <p className="text-base-content/70 leading-relaxed max-w-xs">
                Share your screen, discuss solutions, and learn from each other
                in real-time
              </p>

              {/* Bottom Badge */}
              <div className="mt-5 badge badge-primary badge-outline px-4 py-3 font-medium">
                Collab
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
