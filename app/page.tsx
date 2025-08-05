"use client"

import { FloatingResumeButton } from "@/components/floating-resume-button"
import { Navigation } from "@/components/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Facebook, Instagram, Linkedin, Mail, MapPin } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export default function Portfolio() {
  const experiences = [
    {
      id: 1,
      image: "/documentation/Week1/IMG20250616094138.jpg",
      title: "First Day Orientation",
      caption: "Got familiar with the office setup, work environment, and started assisting with voter-related tasks.",
      date: "Week 1",
    },
    {
      id: 2,
      image: "/documentation/Week2/2025-08-04T09_27_01.png",
      title: "Sorting and Organizing",
      caption: "Helped sort BIR forms, learned the basics of file documentation, and managed voter data lists.",
      date: "Week 2",
    },
    {
      id: 3,
      image: "/documentation/Week3/IMG20250702103013.jpg",
      title: "Encoding and Verification",
      caption: "Assisted in encoding Comelec IDs and verifying Election Registration Board files.",
      date: "Week 3",
    },
    {
      id: 4,
      image: "/documentation/Week4/2025-08-04T10_18_28.png",
      title: "Inventory and Labeling",
      caption: "Performed inventory of documents and materials, created envelope labels, and helped sort old voter IDs.",
      date: "Week 4",
    },
    {
      id: 5,
      image: "/documentation/Week5/IMG20250714084010.jpg",
      title: "Document Management",
      caption: "Sorted ERB folders, printed transferee forms, organized voter lists, and processed voter certificate requests.",
      date: "Week 5",
    },
    {
      id: 6,
      image: "/documentation/Week6/IMG20250801081022.jpg",
      title: "System Training and Final Tasks",
      caption: "Learned the VRS updating process, prepped application forms, and participated in briefing for upcoming registration.",
      date: "Week 6",
    },
  ];



  const [selectedWeek, setSelectedWeek] = useState(1)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="relative py-20 px-4 md:py-32 pt-32">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3 space-y-6">
              <div className="space-y-4">
                <Badge className="w-fit bg-secondary text-white hover:bg-secondary/90">
                  <Calendar className="w-3 h-3 mr-1" />
                  Midyear 2024 - 2025
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                  Practicum 1 - Portfolio
                  <span className="text-primary"> Journey</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  A transformative 6-week experience as an Intern at Commission on Elections Olongapo City.
                </p>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Olongapo City, Philippines
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  June 19, 2025 - July 31, 2025
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white"
                  onClick={() => window.open("mailto:202310293@gordoncollege.edu.ph", "_blank")}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Get In Touch
                </Button>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="relative">
                {/* Profile Picture Container */}
                <div className="relative mx-auto w-80 h-80 mb-6">
                  {/* Main Profile Picture */}
                  <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/15 border-4 border-white shadow-2xl">
                    <Image
                      src="/ID%20Picture.JPG"
                      alt="Profile Picture"
                      width={320}
                      height={320}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full shadow-lg"></div>
                  <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary rounded-full shadow-lg"></div>
                  <div className="absolute top-1/2 -left-6 w-4 h-4 bg-primary/60 rounded-full"></div>
                  <div className="absolute top-1/4 -right-6 w-3 h-3 bg-secondary/60 rounded-full"></div>
                </div>

                {/* Optional: Add a caption or title under the photo */}
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">On-The-Job Trainee</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">About My Experience</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              During my internship at the Commission on Elections (COMELEC) – Olongapo City, 
              I gained valuable hands-on experience in government office operations, document management, 
              and even a brief public service during Voter Registration Period. I handled front desk responsibilities, processed voter certification requests, 
              and assisted with organizing, verifying, and encoding official election documents. 
              This experience not only sharpened my technical skills in data handling and office software 
              but also strengthened my communication, organization, and teamwork abilities in a real-world professional setting.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">50+ Documents Processed</div>
                  <div className="text-sm text-muted-foreground">Processed, sorted, and organized official election forms, voter records, and public service documents across multiple departments.

</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">6 Weeks of Learning</div>
                  <div className="text-sm text-muted-foreground">Gained hands-on experience in public service, technical workflows, and real-world government operations.</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">5+ Technical Tools Used</div>
                  <div className="text-sm text-muted-foreground">Learned and worked with systems like the Voters Registration System (VRS), SK Registry System, Microsoft Excel, Word, and various office tools for encoding and records management.</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Gallery */}
      <section id="journey" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">My Journey in Pictures</h2>
            <p className="text-lg text-muted-foreground">
              From day one to last day - here are the moments that defined my internship experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experiences.map((experience) => (
              <Card key={experience.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={experience.image || "/placeholder.svg"}
                    alt={experience.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20">
                      {experience.date}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{experience.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{experience.caption}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Documentation Gallery */}
      <section id="documentation" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Weekly Documentation</h2>
            <p className="text-lg text-muted-foreground">
              A comprehensive gallery of my weekly progress, tasks accomplished, and project milestones
            </p>
          </div>

          {/* Week Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {[1, 2, 3, 4, 5, 6].map((week) => (
              <Button
                key={week}
                variant="outline"
                size="sm"
                onClick={() => setSelectedWeek(week)}
                className={`border-primary text-primary hover:bg-primary hover:text-white bg-transparent transition-all duration-200 ${
                  selectedWeek === week ? "bg-primary text-white" : ""
                }`}
              >
                Week {week}
              </Button>
            ))}
          </div>

{selectedWeek === 1 && (
  <div className="space-y-6 mb-16">
    <div className="flex items-center gap-3 justify-center">
      <Badge className="bg-secondary text-white">Week 1</Badge>
      <h3 className="text-2xl font-bold">Getting Oriented</h3>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* BIR Form Sorting */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week1/IMG20250616094138.jpg"
            alt="Organizing BIR Form 2316"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Organized and checked BIR Form 2316 for teachers from the May 12, 2025 National Local Elections.
            </p>
          </div>
        </div>
      </div>

      {/* Voter’s Certificate Process */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week1/IMG20250616151459.jpg"
            alt="Front Desk Task"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Learned how to process Voter’s Certificates and assist walk-in clients at the front desk.
            </p>
          </div>
        </div>
      </div>

      {/* Barangay Record Updates */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week1/IMG20250620153047.jpg"
            alt="Barangay Records"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Stamped and updated records for multiple barangays like Kalaklan, West Tapinac, and Gordon Heights II.
            </p>
          </div>
        </div>
      </div>

      {/* Death Record Verification */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week1/IMG20250616151454.jpg"
            alt="Death Records Check"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Verified and updated status of deceased individuals in the Voters Registry System.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)}


        {selectedWeek === 2 && (
          <div className="space-y-6 mb-16">
            <div className="flex items-center gap-3 justify-center">
              <Badge className="bg-secondary text-white">Week 2</Badge>
              <h3 className="text-2xl font-bold">Document Check & Front Desk</h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Front Desk Tasks */}
              <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/documentation/Week2/2025-08-04T09_12_46.png"
                    alt="Assisting voter certificate request"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <p className="text-sm font-medium">
                      Assisting with voter certificate requests at the front desk.
                    </p>
                  </div>
                </div>
              </div>

              {/* Printing Applications */}
              <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/documentation/Week2/IMG20250627083122.jpg"
                    alt="Printing new voter applications"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <p className="text-sm font-medium">
                      Sorting and encoding application forms for multiple barangays.
                      
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Document Review */}
              <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/documentation/Week2/2025-08-04T09_17_35.png"
                    alt="Checking document completeness"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <p className="text-sm font-medium">
                      Verified and marked complete/incomplete application forms.
                    </p>
                  </div>
                </div>
              </div>

              {/* Application Sorting */}
              <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/documentation/Week2/2025-08-04T09_27_01.png"
                    alt="Checking document completeness"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <p className="text-sm font-medium">
                      Printed and reviewed registration forms from East Bajac-Bajac.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

{selectedWeek === 3 && (
  <div className="space-y-6 mb-16">
    <div className="flex items-center gap-3 justify-center">
      <Badge className="bg-secondary text-white">Week 3</Badge>
      <h3 className="text-2xl font-bold">ERB Documentation & Encoding</h3>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* ERB Folder Sorting */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week3/IMG20250702111031.jpg"
            alt="ERB folder sorting"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Sorted and arranged ERB hearing folders by date and document type.
            </p>
          </div>
        </div>
      </div>

      {/* Front Desk Inquiry Support */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week3/IMG20250702103013.jpg"
            alt="Front desk work"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Assisted with voter certificate requests and answered walk-in inquiries.
            </p>
          </div>
        </div>
      </div>

      {/* ERB Encoding */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week3/IMG20250704081842.jpg"
            alt="ERB encoding task"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Verified, encoded, and organized ERB documents for system entry.
            </p>
          </div>
        </div>
      </div>

      {/* Physical Document Filing */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week3/IMG20250703111648.jpg"
            alt="Document filing"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Filed processed forms and encoded records into the proper physical drawers.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)}


{selectedWeek === 4 && (
  <div className="space-y-6 mb-16">
    <div className="flex items-center gap-3 justify-center">
      <Badge className="bg-secondary text-white">Week 4</Badge>
      <h3 className="text-2xl font-bold">Organizing Records & Managing Front Desk</h3>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Election Reports Inventory */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week4/2025-08-04T09_42_40.png"
            alt="Organizing Election Registration Reports"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Inventoried and organized Election Registration Reports chronologically, then encoded in Excel.
            </p>
          </div>
        </div>
      </div>

      {/* Statement of Expenditures & Labeling */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week4/IMG20250709133814.jpg"
            alt="Statement of Expenditures Sorting"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Sorted Statements of Credentials & Expenditures and labeled EDCVL & PCVL envelopes by barangay and election date.
            </p>
          </div>
        </div>
      </div>

      {/* Voter's ID Sorting */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week4/IMG20250711143304.jpg"
            alt="Sorting Voter's ID Cards"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Organized old Voter’s ID cards by barangay into boxes and shelves for long-term storage.
            </p>
          </div>
        </div>
      </div>

      {/* Meeting About Animation Task */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week4/IMG20250709105725.jpg"
            alt="Interns meeting with election officer"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Attended a meeting with the Election Assistants for our upcoming animation project on voter registration.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
            
        {selectedWeek === 5 && (
  <div className="space-y-6 mb-16">
    <div className="flex items-center gap-3 justify-center">
      <Badge className="bg-secondary text-white">Week 5</Badge>
      <h3 className="text-2xl font-bold">Data Handling & Public Assistance</h3>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Front Desk Assistance */}
      
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week5/IMG20250714084010.jpg"
            alt="Front desk assistance"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Continued assisting walk-in clients at the front desk for Voter’s Certificate requests and answer inquiries.
            </p>
          </div>
        </div>
      </div>

      {/* Organizing ERB Hearing Folders */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week5/2025-08-04T09_48_28.png"
            alt="ERB Hearing Folders"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Organized and encoded ERB Hearing folders in order before archiving them.
            </p>
          </div>
        </div>
      </div>

      {/* Voter List Sorting by Precinct */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week5/2025-08-04T09_51_38.png"
            alt="Sorting voters list by precinct"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Sorted the New Cabalan voters list used in May 12 elections by their precinct numbers.
            </p>
          </div>
        </div>
      </div>

      {/* Job Order Personnel Lookup */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week5/IMG20250717163003.jpg"
            alt="Voters Registry System task"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Researched Job Order Personnel from Pag-Asa using the registry system and logged relevant details.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)}


{selectedWeek === 6 && (
  <div className="space-y-6 mb-16">
    <div className="flex items-center gap-3 justify-center">
      <Badge className="bg-secondary text-white">Week 6</Badge>
      <h3 className="text-2xl font-bold">Registration Prep & System Tasks</h3>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
 {/* Learning to Update VRS */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week6/IMG20250728104828.jpg"
            alt="Learning how to update VRS"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Learned the step-by-step procedure for updating the Voters Registry System from the Election Assistant.
            </p>
          </div>
        </div>
      </div>


      {/* Stamping Application Forms */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week6/2025-08-04T09_56_16.png"
            alt="Stamping application forms"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Stamped and labeled ERB Hearing dates on forms in preparation for voter registration.
            </p>
          </div>
        </div>
      </div>

      {/* Prisoner Records VRS Task */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week6/2025-08-04T10_04_08.png"
            alt="Checking VRS for prisoner list"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Verified the VRS data of prisoners and documented their voting status and precinct info.
            </p>
          </div>
        </div>
      </div>

      {/* Registration Briefing */}
      <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden">
          <Image
            src="/documentation/Week6/IMG20250801163045.jpg"
            alt="Registration briefing with Election Officer"
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 text-white">
            <p className="text-sm font-medium">
              Attended a registration briefing led by the City Election Officer to discuss intern roles.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
              onClick={() => {
                const element = document.querySelector("#vlog")
                if (element) {
                  element.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
              }}
            >
              Watch Full Journey Video
            </Button>
            
          </div>
        </div>
      </section>

{/* Video Vlog Section */}
<section id="vlog" className="py-20 px-4 bg-muted/30">
  <div className="container mx-auto max-w-4xl">
    <div className="text-center space-y-6 mb-12">
      <h2 className="text-3xl md:text-4xl font-bold">My Internship Vlog</h2>
      <p className="text-lg text-muted-foreground">
        See a glimpse of my experience from nervous first day to confident last day.
      </p>
    </div>

    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="w-full aspect-video">
          <iframe
            src="https://drive.google.com/file/d/13P2Byns5VvoBtnT6Lxcxl8ZxNAJxyNVi/preview"
            width="100%"
            height="100%"
            allow="autoplay"
            className="w-full rounded-lg shadow-lg"
          ></iframe>
        </div>
      </CardContent>
    </Card>

    <div className="mt-8 text-center">
      <p className="text-muted-foreground mb-4">
        This vlog captures the highlights of my 6-week internship at the Commission on Elections (COMELEC) in Olongapo City. 
        From assisting at the front desk and issuing voter’s certificates to organizing electoral documents and learning 
        how to update the Voters Registry System (VRS), every week brought new challenges and growth. 
        This journey not only sharpened my technical and organizational skills, 
        but also helped me gain confidence in a real government office setting.
      </p>
    </div>
    <div className="text-center mt-6">
  <a
    href="https://drive.google.com/file/d/13P2Byns5VvoBtnT6Lxcxl8ZxNAJxyNVi/view"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block px-6 py-3 bg-primary text-white rounded-lg shadow hover:bg-primary/90 transition"
  >
    Watch Internship Vlog on Google Drive
  </a>
</div>
  </div>
</section>



      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Let's Connect</h2>
            <p className="text-lg text-muted-foreground">
              Interested in hearing more about my experience or discussing opportunities? I'd love to connect and share
              more about my journey.
            </p>
            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                size="lg"
                className="border-secondary text-secondary hover:bg-secondary hover:text-white bg-transparent"
                onClick={() => window.open("https://www.linkedin.com/in/rosary-jane-garcia-2b2596317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", "_blank")}
              >
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-secondary text-secondary hover:bg-secondary hover:text-white bg-transparent"
                onClick={() => window.open("https://www.facebook.com/rosaryjane.garcia/", "_blank")}
              >
                <Facebook className="w-4 h-4 mr-2" />
                Facebook
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-secondary text-secondary hover:bg-secondary hover:text-white bg-transparent"
                onClick={() => window.open("https://www.instagram.com/rosary_garcia/profilecard/?igsh=ZWdqcDBvZ283bTEy", "_blank")}
              >
                <Instagram className="w-4 h-4 mr-2" />
                Instagram
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 My Internship Portfolio. Built with Next.js and Tailwind CSS.</p>
          </div>
        </div>
      </footer>

      {/* Floating Resume Button */}
      <FloatingResumeButton />
    </div>
  )
}
