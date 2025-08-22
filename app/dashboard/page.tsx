"use client"

import React from "react"
import { motion } from "framer-motion"
import { useState } from "react"
import { Upload, Video, FileText, Download, Trash2, Eye, Play, Share2, Sparkles, Clock, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

const sampleVideo = {
  id: 1,
  title: "Quantum Physics Explained Like You're 5 (GONE WRONG)",
  thumbnail: "/quantum-brainrot-thumbnail.png",
  duration: "2:34",
  views: "1.2M",
  likes: "89K",
  status: "completed",
  downloadUrl: "#",
  shareUrl: "#",
}

export default function Dashboard() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [videoGenerated, setVideoGenerated] = useState(false)
  const [selectedBrainrotType, setSelectedBrainrotType] = useState("subway-surfers")
  const [selectedVoiceStyle, setSelectedVoiceStyle] = useState("energetic")

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type === "application/pdf") {
      setUploadedFile(file)
      setVideoGenerated(false)
    }
  }

  const handleGenerate = () => {
    if (!uploadedFile) return
    
    setIsGenerating(true)
    setProgress(0)

    // Simulate video generation progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsGenerating(false)
          setVideoGenerated(true)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  return (
    <div className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Brainrot Generator</h1>
          <p className="text-gray-400">Upload PDF → Select Style → Generate Viral Video</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Upload & Configuration */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            {/* File Upload Section */}
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 mb-6">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Upload className="w-5 h-5 mr-2" />
                  Upload PDF
                </CardTitle>
                <CardDescription className="text-gray-400">Drop your boring document here to transform it</CardDescription>
              </CardHeader>
              <CardContent>
                {!uploadedFile ? (
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center hover:border-purple-500 transition-colors">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <ArrowUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-white font-medium mb-2">Choose a PDF file</h3>
                      <p className="text-gray-400 text-sm mb-4">or drag and drop it here</p>
                      <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                        <Upload className="w-4 h-4 mr-2" />
                        Select File
                      </Button>
                    </label>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="w-12 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-medium">{uploadedFile.name}</h3>
                      <p className="text-gray-400 text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-red-400 hover:text-red-300"
                      onClick={() => setUploadedFile(null)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Configuration Section */}
            {uploadedFile && (
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 mb-6">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Video Configuration
                  </CardTitle>
                  <CardDescription className="text-gray-400">Customize your brainrot style</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Brainrot Style</label>
                    <select 
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                      value={selectedBrainrotType}
                      onChange={(e) => setSelectedBrainrotType(e.target.value)}
                    >
                      <option value="subway-surfers">Subway Surfers Gameplay</option>
                      <option value="minecraft">Minecraft Parkour</option>
                      <option value="family-guy">Family Guy Clips</option>
                      <option value="satisfying">Satisfying Videos</option>
                      <option value="minecraft-building">Minecraft Building</option>
                      <option value="roblox">Roblox Adventures</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Voice Style</label>
                    <select 
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                      value={selectedVoiceStyle}
                      onChange={(e) => setSelectedVoiceStyle(e.target.value)}
                    >
                      <option value="energetic">Energetic TikToker</option>
                      <option value="chill">Chill Narrator</option>
                      <option value="dramatic">Dramatic Storyteller</option>
                      <option value="funny">Comedy Genius</option>
                      <option value="educational">Educational YouTuber</option>
                    </select>
                  </div>

                  {!isGenerating && !videoGenerated && (
                    <Button
                      onClick={handleGenerate}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Brainrot Video
                    </Button>
                  )}

                  {isGenerating && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Creating your brainrot masterpiece...</span>
                        <span className="text-white">{progress}%</span>
                      </div>
                      <Progress value={progress} className="w-full" />
                      <p className="text-xs text-gray-500">This usually takes 2-3 minutes</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </motion.div>

          {/* Right Column - Video Preview */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            {videoGenerated ? (
              <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Video className="w-5 h-5 mr-2" />
                    Your Brainrot Video
                  </CardTitle>
                  <CardDescription className="text-gray-400">Your masterpiece is ready to go viral!</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative mb-4">
                    <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-lg overflow-hidden relative">
                      <img
                        src={sampleVideo.thumbnail || "/placeholder.svg"}
                        alt="Video thumbnail"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <Button size="lg" className="bg-white/20 backdrop-blur-sm hover:bg-white/30">
                          <Play className="w-6 h-6" />
                        </Button>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-white text-xs">
                        {sampleVideo.duration}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-white font-medium mb-2">{sampleVideo.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {sampleVideo.views} views
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {sampleVideo.duration}
                        </div>
                        <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                          {sampleVideo.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>

                    <div className="bg-white/5 rounded-lg p-4">
                      <h4 className="text-white font-medium mb-2">Video Stats</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">Format:</span>
                          <span className="text-white ml-2">MP4 (1080p)</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Size:</span>
                          <span className="text-white ml-2">45.2 MB</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Duration:</span>
                          <span className="text-white ml-2">{sampleVideo.duration}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Style:</span>
                          <span className="text-white ml-2">Subway Surfers</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Video className="w-16 h-16 text-gray-500 mb-4" />
                  <h3 className="text-white font-medium mb-2">No video generated yet</h3>
                  <p className="text-gray-400 text-center">
                    Upload a PDF and configure your settings to create your brainrot video
                  </p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
