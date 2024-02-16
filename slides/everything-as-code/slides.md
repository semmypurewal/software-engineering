---
title: "Everything-as-Code"

revealOptions:
  transition: 'fade'
  center: false
---
### What do we mean by Everything-as-Code?

---
### What do we mean by Everything-as-Code?

* Related term: Infrastructure-as-Code

---
## Version Control all the things!

* Product Code
* Documentation (Markdown)
* Product Configuration (Feature Flags)
* Developer Environments (Vagrant, Docker)
* Enterprise Infrastructure (Chef, Puppet)
* Server Infrastructure (Docker, Terraform)

---
## A Bit of History

* What were "servers" way back in the day?
* What are "servers" now?

---
## "Cloud Computing"

* You don't "own" the servers, you "rent" them
* Optimal use of the servers you're renting is essential

---
## Evolution of "Optimal Use"

* Virtualization
* Containerization

---
## Virtualization

* Running a computer "inside" another computer
* Think of emulation
* Later CPUs had hardware support for virtualization
* VMWare, VirtualBox

---
## Containerization

* Enabled by Linux Kernel technologies
    - `chroot`
    - cgroups
* Docker
* Less resource-intensive than virtualization
* Powerful tool for experimentation

---
## Docker Demos