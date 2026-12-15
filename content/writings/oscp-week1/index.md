---
title: Week 1 of OSCP
date: "2026-11-24"
tags: [tech, cybersecurity, OSCP]
---

A week ago I started the [Offsec Pen-200 course](https://www.offsec.com/courses/pen-200/) for the Offensive Security Certified Professional certification (OSCP). The certification exam involves penetrating various machines in a lab environment, obtaining objectives, and writing a technical report on your attack and results. 

### Why now?
Even as a teenager I have always been intrigued with cybersecurity through the classic way of seeing the cool documentaries about hacker groups with cool names like Fancy Bear and Anonymous. But I never really got into it because honestly, I didn't really believe I could do it. I would hear about these child hackers who[ hacked into the ISS at 16](https://en.wikipedia.org/wiki/Jonathan_James) and I'd think it's too late for me to learn something like that. 

But by now I've lived through enough of life to see that starting later doesn't mean the opportunities have been closed off. In college, I thought it was too late for me to be a computer science major because I assumed everyone was coding from their diapers and I hadn't written a single line of code until I was 20. Since then, I won a statewide hackathon in college, worked professionally as a software engineer for over 4 years, and now I'm coming after this OSCP certification. 

### Why the OSCP?
There's a bunch of certifications in cybersecurity. It's interesting because there's practically none for software engineering they just play Answer My Riddles Three and if you make it through they give you a six figure salary. 

![[catmeme.png|226]]

Usually those getting into cybersecurity wouldn't take OSCP first since it's seen as a specialization certification you'd take after a general certification like  [CompTIA Security+ ](https://www.comptia.org/en-us/certifications/security/). 

The short answer: I want the clout 😎

The OSCP is a 24 hour webcam proctored exam with no AI tools allowed. I love technical standardized tests like this because it's not just about memorizing vocabulary and content. Either you hack into the machines or you don't pass. 

Even though AI has largely changed the landscape of cybersecurity and tools used for penetration testing, the mindset and techniques used are still the same. With the OSCP, I want to get the foundational skills that will enable me to use the new AI frameworks more effectively. 

![[cve-explorer.png]]
> Data from: [Epoch AI](https://epoch.ai/data/cve?view=graph)

### What I've learned from Week 1 so far

To be completely honest, the content in the first week has been relatively mundane. I was introduced to some of the important laws and frameworks used like NIST and FedRAMP. I set up my Kali Linux Virtual Machine with VMWare Fusion on my Macbook which was relatively straightforward. There was even a module on pedagogy and learning methodology. There were multiple times were I would want to skip a module to the next thing, but right when I'd be at my limit I'd find some random interesting fact that would keep me reading. Who knew [fact] Those interesting tidbits and the fact that I intended to squeeze every bit of value out of the money I spent for this course kept me going. 

Past all the preliminary topics, I finally got to my first technical content module: Information Gathering. 
### The Reconnaissance Rabbit Hole

The information gathering module talks about various Passive and Active enumeration tools and how they're used. There, I was introduced to [Shodan](https://www.shodan.io/dashboard), a search engine for devices on the open internet. After I made my account, I couldn't help but spend a whole day snooping around at all the devices in my city. I found unprotected security camera feeds, a local medical professional's enterprise network all registered under their own name and address, and a local government agency's PowerBI dashboard. 

Out of paranoia I double checked my own network by doing a scan of my public IP and found only my wireguard port open as expected. 

![[spongebob.png]]
> Nothing to see here. 

Looking forward to the attack modules coming up soon! 