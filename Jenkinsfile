pipeline {
  agent any
  
  environment {
      DOCKER_REGISTRY = 'your-registry.com'
      IMAGE_NAME = 'financial-tools'
      KUBECONFIG = credentials('kubeconfig')
      DOCKER_CREDENTIALS = credentials('docker-registry-credentials')
  }
  
  stages {
      stage('Checkout') {
          steps {
              checkout scm
          }
      }
      
      stage('Install Dependencies') {
          steps {
              script {
                  sh 'npm ci'
              }
          }
      }
      
      stage('Run Tests') {
          steps {
              script {
                  sh 'npm run test'
              }
          }
      }
      
      stage('Build Application') {
          steps {
              script {
                  sh 'npm run build'
              }
          }
      }
      
      stage('Build Docker Image') {
          steps {
              script {
                  def imageTag = "${env.BUILD_NUMBER}"
                  def fullImageName = "${DOCKER_REGISTRY}/${IMAGE_NAME}:${imageTag}"
                  
                  sh "docker build -t ${fullImageName} ."
                  sh "docker tag ${fullImageName} ${DOCKER_REGISTRY}/${IMAGE_NAME}:latest"
                  
                  env.DOCKER_IMAGE = fullImageName
              }
          }
      }
      
      stage('Push Docker Image') {
          steps {
              script {
                  docker.withRegistry("https://${DOCKER_REGISTRY}", 'docker-registry-credentials') {
                      sh "docker push ${env.DOCKER_IMAGE}"
                      sh "docker push ${DOCKER_REGISTRY}/${IMAGE_NAME}:latest"
                  }
              }
          }
      }
      
      stage('Deploy to Kubernetes') {
          steps {
              script {
                  sh """
                      kubectl apply -f k8s/namespace.yaml
                      kubectl apply -f k8s/deployment.yaml
                      kubectl apply -f k8s/service.yaml
                      kubectl apply -f k8s/ingress.yaml
                      kubectl apply -f k8s/hpa.yaml
                      
                      kubectl set image deployment/financial-tools-app financial-tools=${env.DOCKER_IMAGE} -n financial-tools
                      kubectl rollout status deployment/financial-tools-app -n financial-tools
                  """
              }
          }
      }
      
      stage('Health Check') {
          steps {
              script {
                  sh """
                      kubectl wait --for=condition=available --timeout=300s deployment/financial-tools-app -n financial-tools
                      kubectl get pods -n financial-tools
                  """
              }
          }
      }
  }
  
  post {
      always {
          cleanWs()
      }
      success {
          echo 'Deployment successful!'
      }
      failure {
          echo 'Deployment failed!'
      }
  }
}
